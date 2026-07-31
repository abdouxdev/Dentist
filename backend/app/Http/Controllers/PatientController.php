<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class PatientController extends Controller
{
    public function dashboard(): Response
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        $upcomingAppointments = collect();
        $pastAppointments = collect();

        if ($patient) {
            $now = Carbon::now();

            $upcomingAppointments = Appointment::where('patient_id', $patient->id)
                ->where(function ($query) use ($now) {
                    $query->whereDate('date', '>', $now->toDateString())
                        ->orWhere(function ($q) use ($now) {
                            $q->whereDate('date', $now->toDateString())
                                ->whereTime('start_time', '>=', $now->format('H:i:s'));
                        });
                })
                ->with('doctor')
                ->orderBy('date')
                ->orderBy('start_time')
                ->get()
                ->map(function ($appointment) {
                    return [
                        'id' => $appointment->id,
                        'doctor_name' => $appointment->doctor->name ?? 'N/A',
                        'date' => $appointment->date->format('Y-m-d'),
                        'time' => Carbon::parse($appointment->start_time)->format('H:i'),
                        'type' => $appointment->type,
                        'status' => $appointment->status,
                    ];
                });

            $pastAppointments = Appointment::where('patient_id', $patient->id)
                ->where(function ($query) use ($now) {
                    $query->whereDate('date', '<', $now->toDateString())
                        ->orWhere(function ($q) use ($now) {
                            $q->whereDate('date', $now->toDateString())
                                ->whereTime('start_time', '<', $now->format('H:i:s'));
                        });
                })
                ->with('doctor')
                ->orderByDesc('date')
                ->orderByDesc('start_time')
                ->get()
                ->map(function ($appointment) {
                    return [
                        'id' => $appointment->id,
                        'doctor_name' => $appointment->doctor->name ?? 'N/A',
                        'date' => $appointment->date->format('Y-m-d'),
                        'time' => Carbon::parse($appointment->start_time)->format('H:i'),
                        'type' => $appointment->type,
                        'status' => $appointment->status,
                    ];
                });
        }

        return Inertia::render('Patient/Dashboard', [
            'upcomingAppointments' => $upcomingAppointments,
            'pastAppointments' => $pastAppointments,
        ]);
    }
}
