<?php

namespace App\Http\Controllers;

use App\Http\Requests\AppointmentRequest;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use App\Notifications\AppointmentBooked;
use App\Notifications\AppointmentStatusChanged;
use App\Notifications\NewAppointmentForDoctor;
use App\Services\FamilyBookingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentController extends Controller
{
    public function __construct(
        protected FamilyBookingService $familyBookingService
    ) {}

    public function create(): Response
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        $doctors = User::where('role', 'doctor')->get(['id', 'name']);

        $familyMembers = collect();
        if ($patient && $patient->family_group_id) {
            $familyMembers = Patient::where('family_group_id', $patient->family_group_id)
                ->where('id', '!=', $patient->id)
                ->get()
                ->map(function ($member) {
                    return [
                        'id' => $member->id,
                        'full_name' => $member->user->name ?? ($member->first_name . ' ' . $member->last_name),
                        'first_name' => $member->first_name,
                        'last_name' => $member->last_name,
                        'relationship' => $member->relationship_to_primary,
                        'date_of_birth' => $member->date_of_birth?->format('Y-m-d'),
                    ];
                });
        }

        return Inertia::render('Patient/CreateAppointment', [
            'doctors' => $doctors,
            'familyMembers' => $familyMembers,
            'hasFamilyGroup' => $patient && $patient->family_group_id !== null,
        ]);
    }

    public function store(AppointmentRequest $request): RedirectResponse
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        if (! $patient) {
            return redirect()->back()->withErrors(['patient' => 'Patient record not found.']);
        }

        $appointment = Appointment::create([
            'patient_id' => $patient->id,
            'doctor_id' => $request->doctor_id,
            'date' => $request->appointment_date,
            'start_time' => $request->appointment_time,
            'end_time' => \Carbon\Carbon::parse($request->appointment_time)->addMinutes(30)->format('H:i'),
            'type' => $request->type,
            'notes' => $request->notes,
            'status' => 'pending',
        ]);

        $appointment->load('patient.user', 'doctor');

        $patientUser = $appointment->patient->user;
        $doctorUser = $appointment->doctor;

        if ($patientUser) {
            $patientUser->notify(new AppointmentBooked($appointment));
        }
        if ($doctorUser) {
            $doctorUser->notify(new NewAppointmentForDoctor($appointment));
        }

        return redirect()->route('patient.appointments');
    }

    public function consecutiveSlots(Request $request): \Illuminate\Http\JsonResponse
    {
        $request->validate([
            'doctor_id' => 'required|exists:users,id',
            'date' => 'required|date|after_or_equal:today',
            'patient_ids' => 'required|array|min:1|max:4',
            'patient_ids.*' => 'exists:patients,id',
        ]);

        $totalDuration = count($request->patient_ids) * 30;
        $windows = $this->familyBookingService->findConsecutiveSlots(
            $request->doctor_id,
            $request->date,
            $totalDuration
        );

        return response()->json(['windows' => $windows]);
    }

    public function familyStore(Request $request): RedirectResponse
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        if (! $patient) {
            return redirect()->back()->withErrors(['patient' => 'Patient record not found.']);
        }

        $request->validate([
            'doctor_id' => 'required|exists:users,id',
            'appointment_date' => 'required|date|after_or_equal:today',
            'appointment_time' => 'required|string',
            'patient_ids' => 'required|array|min:1|max:4',
            'patient_ids.*' => 'exists:patients,id',
            'type' => 'required|string',
            'notes' => 'nullable|string|max:500',
        ]);

        try {
            $result = $this->familyBookingService->bookFamilyAppointment(
                $patient,
                $request->doctor_id,
                $request->appointment_date,
                $request->patient_ids,
                $request->appointment_time,
                $request->type,
                $request->notes
            );

            foreach ($result['appointments'] as $appointment) {
                if ($appointment->patient->user) {
                    $appointment->patient->user->notify(new AppointmentBooked($appointment));
                }
                $appointment->doctor->notify(new NewAppointmentForDoctor($appointment));
            }

            return redirect()->route('patient.appointments')
                ->with('success', __('تم حجز المواعيد العائلية بنجاح'));
        } catch (\InvalidArgumentException $e) {
            return redirect()->back()->withErrors(['family_booking' => $e->getMessage()]);
        }
    }

    public function index(): Response
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        $appointments = collect();
        if ($patient) {
            $appointments = Appointment::where('patient_id', $patient->id)
                ->with('doctor')
                ->orderByDesc('date')
                ->orderByDesc('start_time')
                ->paginate(10)
                ->through(function ($appointment) {
                    return [
                        'id'          => $appointment->id,
                        'doctor_name' => $appointment->doctor->name ?? 'N/A',
                        'date'        => $appointment->date->format('Y-m-d'),
                        'time'        => \Carbon\Carbon::parse($appointment->start_time)->format('H:i'),
                        'type'        => $appointment->type,
                        'status'      => $appointment->status,
                    ];
                });
        }

        return Inertia::render('Patient/Appointments', [
            'appointments' => $appointments,
        ]);
    }

    public function doctorIndex(): Response
    {
        $doctor = Auth::user();

        $status = request('status');

        $appointments = Appointment::where('doctor_id', $doctor->id)
            ->when($status, fn($q) => $q->where('status', $status))
            ->with('patient.user')
            ->orderBy('date')
            ->orderBy('start_time')
            ->paginate(10)
            ->through(function ($appointment) {
                $patient = $appointment->patient;
                $isFamilyBooking = $appointment->booking_batch_id !== null;
                return [
                    'id'               => $appointment->id,
                    'patient_name'     => $patient->user->name ?? ($patient->first_name . ' ' . $patient->last_name),
                    'patient_phone'    => $patient->phone ?? '',
                    'date'             => $appointment->date->format('Y-m-d'),
                    'time'             => \Carbon\Carbon::parse($appointment->start_time)->format('H:i'),
                    'end_time'         => \Carbon\Carbon::parse($appointment->end_time)->format('H:i'),
                    'type'             => $appointment->type,
                    'status'           => $appointment->status,
                    'booking_batch_id' => $appointment->booking_batch_id,
                    'is_family_booking'=> $isFamilyBooking,
                ];
            });

        return Inertia::render('Doctor/Appointments', [
            'appointments' => $appointments,
        ]);
    }

    public function updateStatus(Request $request, Appointment $appointment): RedirectResponse
    {
        $request->validate([
            'status' => ['required', 'string', 'in:confirmed,cancelled'],
            'cancellation_reason' => ['nullable', 'string', 'max:500'],
        ]);

        $appointment->update([
            'status' => $request->status,
            'cancellation_reason' => $request->status === 'cancelled' ? $request->cancellation_reason : null,
        ]);

        $appointment->load('patient.user', 'doctor');

        $patientUser = $appointment->patient->user;
        $patientUser->notify(new AppointmentStatusChanged($appointment, $request->status));

        return redirect()->route('doctor.appointments');
    }
}
