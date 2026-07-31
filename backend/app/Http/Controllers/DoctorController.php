<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Patient;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DoctorController extends Controller
{
    public function dashboard(): Response
    {
        $doctor = Auth::user();
        $today = Carbon::today();

        $todayAppointmentsCount = Appointment::where('doctor_id', $doctor->id)
            ->whereDate('date', $today)
            ->count();

        $totalPatientsCount = Patient::count();

        $pendingApprovals = Appointment::where('doctor_id', $doctor->id)
            ->where('status', 'pending')
            ->count();

        $todayAppointments = Appointment::where('doctor_id', $doctor->id)
            ->whereDate('date', $today)
            ->with('patient.user')
            ->orderBy('start_time')
            ->get()
            ->map(function ($appointment) {
                $patient = $appointment->patient;
                return [
                    'id'               => $appointment->id,
                    'patient_name'     => $patient->user->name ?? ($patient->first_name . ' ' . $patient->last_name),
                    'patient_phone'    => $patient->phone ?? '',
                    'time'             => Carbon::parse($appointment->start_time)->format('H:i'),
                    'type'             => $appointment->type,
                    'status'           => $appointment->status,
                    'notes'            => $appointment->notes,
                    'booking_batch_id' => $appointment->booking_batch_id,
                    'is_family_booking'=> $appointment->booking_batch_id !== null,
                ];
            });

        $confirmedToday = Appointment::where('doctor_id', $doctor->id)
            ->whereDate('date', $today)
            ->where('status', 'confirmed')
            ->count();

        return Inertia::render('Doctor/Dashboard', [
            'todayAppointmentsCount' => $todayAppointmentsCount,
            'totalPatientsCount'     => $totalPatientsCount,
            'pendingApprovals'       => $pendingApprovals,
            'confirmedToday'         => $confirmedToday,
            'todayAppointments'      => $todayAppointments,
        ]);
    }

    public function patients(Request $request): Response
    {
        $search = $request->get('search', '');

        $patients = Patient::with('user', 'appointments')
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('first_name', 'ilike', "%{$search}%")
                      ->orWhere('last_name', 'ilike', "%{$search}%")
                      ->orWhere('phone', 'ilike', "%{$search}%")
                      ->orWhereHas('user', function ($uq) use ($search) {
                          $uq->where('name', 'ilike', "%{$search}%")
                             ->orWhere('email', 'ilike', "%{$search}%");
                      });
                });
            })
            ->orderBy('created_at', 'desc')
            ->paginate(15)
            ->through(function ($patient) {
                $lastAppointment = $patient->appointments()->orderByDesc('date')->first();
                $totalAppointments = $patient->appointments()->count();
                return [
                    'id'                  => $patient->id,
                    'name'                => $patient->user->name ?? ($patient->first_name . ' ' . $patient->last_name),
                    'email'               => $patient->user->email ?? $patient->email,
                    'phone'               => $patient->phone ?? $patient->user->phone ?? '',
                    'gender'              => $patient->gender,
                    'date_of_birth'       => $patient->date_of_birth ? $patient->date_of_birth->format('Y-m-d') : null,
                    'total_appointments'  => $totalAppointments,
                    'last_appointment'    => $lastAppointment ? [
                        'date'   => $lastAppointment->date->format('Y-m-d'),
                        'type'   => $lastAppointment->type,
                        'status' => $lastAppointment->status,
                    ] : null,
                    'created_at'          => $patient->created_at->format('Y-m-d'),
                ];
            });

        return Inertia::render('Doctor/Patients', [
            'patients' => $patients,
            'search'   => $search,
        ]);
    }

    public function showPatient(Patient $patient): Response
    {
        $patient->load('user', 'appointments.doctor');

        $appointments = $patient->appointments()
            ->with('doctor')
            ->orderByDesc('date')
            ->get()
            ->map(function ($apt) {
                return [
                    'id'         => $apt->id,
                    'date'       => $apt->date->format('Y-m-d'),
                    'time'       => Carbon::parse($apt->start_time)->format('H:i'),
                    'type'       => $apt->type,
                    'status'     => $apt->status,
                    'notes'      => $apt->notes,
                ];
            });

        return Inertia::render('Doctor/PatientDetail', [
            'patient' => [
                'id'            => $patient->id,
                'name'          => $patient->user->name ?? ($patient->first_name . ' ' . $patient->last_name),
                'email'         => $patient->user->email ?? $patient->email,
                'phone'         => $patient->phone ?? $patient->user->phone ?? '',
                'gender'        => $patient->gender,
                'date_of_birth' => $patient->date_of_birth ? $patient->date_of_birth->format('Y-m-d') : null,
                'address'       => $patient->address,
                'notes'         => $patient->notes,
                'created_at'    => $patient->created_at->format('Y-m-d'),
            ],
            'appointments' => $appointments,
        ]);
    }
}
