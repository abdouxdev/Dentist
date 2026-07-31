<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\AvailabilitySlot;
use App\Models\Patient;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class FamilyBookingService
{
    private const MAX_FAMILY_SIZE = 4;
    private const DEFAULT_DURATION = 30;

    public function findConsecutiveSlots(int $doctorId, string $date, int $totalDurationMinutes): array
    {
        $dayOfWeek = Carbon::parse($date)->dayOfWeek;

        $availableSlots = AvailabilitySlot::where('doctor_id', $doctorId)
            ->where('day_of_week', $dayOfWeek)
            ->where('is_available', true)
            ->orderBy('start_time')
            ->get();

        if ($availableSlots->isEmpty()) {
            return [];
        }

        $bookedAppointments = Appointment::where('doctor_id', $doctorId)
            ->whereDate('date', $date)
            ->whereIn('status', ['pending', 'confirmed'])
            ->orderBy('start_time')
            ->get();

        $freeWindows = $this->calculateFreeWindows($availableSlots, $bookedAppointments, $date);

        $result = [];
        foreach ($freeWindows as $window) {
            $windowStart = Carbon::parse($window['start']);
            $windowEnd = Carbon::parse($window['end']);
            $windowDuration = $windowStart->diffInMinutes($windowEnd);

            if ($windowDuration >= $totalDurationMinutes) {
                $slots = [];
                $cursor = $windowStart->copy();
                while ($cursor->diffInMinutes($windowEnd) >= self::DEFAULT_DURATION) {
                    $slotEnd = $cursor->copy()->addMinutes(self::DEFAULT_DURATION);
                    $overlaps = $bookedAppointments->filter(function ($apt) use ($date, $cursor, $slotEnd) {
                        $aptStart = Carbon::parse($date . ' ' . $apt->start_time);
                        $aptEnd = Carbon::parse($date . ' ' . $apt->end_time);
                        return $cursor->lessThan($aptEnd) && $slotEnd->greaterThan($aptStart);
                    });
                    if ($overlaps->isEmpty()) {
                        $slots[] = [
                            'start' => $cursor->format('H:i'),
                            'end' => $slotEnd->format('H:i'),
                        ];
                    }
                    $cursor = $slotEnd;
                }
                if (!empty($slots)) {
                    $result[] = [
                        'start' => $windowStart->format('H:i'),
                        'end' => $windowEnd->format('H:i'),
                        'slots' => $slots,
                    ];
                }
            }
        }

        return $result;
    }

    public function bookFamilyAppointment(Patient $primaryPatient, int $doctorId, string $date, array $patientIds, string $startTime, string $type = 'فحص شامل', ?string $notes = null): array
    {
        if (count($patientIds) > self::MAX_FAMILY_SIZE) {
            throw new \InvalidArgumentException('Maximum ' . self::MAX_FAMILY_SIZE . ' family members allowed per booking.');
        }

        $patients = Patient::whereIn('id', $patientIds)->get();
        if ($patients->count() !== count($patientIds)) {
            throw new \InvalidArgumentException('One or more patients not found.');
        }

        foreach ($patients as $p) {
            if ($p->family_group_id !== $primaryPatient->family_group_id) {
                throw new \InvalidArgumentException("Patient {$p->id} is not in the same family group.");
            }
        }

        $totalDuration = count($patientIds) * self::DEFAULT_DURATION;
        $batchId = Str::uuid()->toString();
        $appointments = [];
        $currentStart = Carbon::parse($date . ' ' . $startTime);

        $consecutiveWindows = $this->findConsecutiveSlots($doctorId, $date, $totalDuration);
        $isValid = false;
        foreach ($consecutiveWindows as $window) {
            $windowStart = Carbon::parse($date . ' ' . $window['start']);
            if ($currentStart->equalTo($windowStart)) {
                $isValid = true;
                break;
            }
        }
        if (!$isValid) {
            $suggested = !empty($consecutiveWindows) ? $consecutiveWindows[0]['start'] : null;
            throw new \InvalidArgumentException($suggested
                ? "The requested time slot is not available. Suggested start time: {$suggested}"
                . ' — ' . __('لا توجد نوافذ زمنية متاحة لهذه المدة.')
                : 'No available consecutive slots found for the family booking duration.'
            );
        }

        DB::transaction(function () use ($patients, $doctorId, $date, &$appointments, &$currentStart, $batchId, $type, $notes) {
            foreach ($patients as $patient) {
                $endTime = $currentStart->copy()->addMinutes(self::DEFAULT_DURATION);
                $appointment = Appointment::create([
                    'patient_id' => $patient->id,
                    'doctor_id' => $doctorId,
                    'family_group_id' => $patient->family_group_id,
                    'booking_batch_id' => $batchId,
                    'date' => $date,
                    'start_time' => $currentStart->format('H:i:s'),
                    'end_time' => $endTime->format('H:i:s'),
                    'duration' => self::DEFAULT_DURATION,
                    'type' => $type,
                    'notes' => $notes,
                    'status' => 'pending',
                ]);
                $appointment->load('patient', 'doctor');
                $appointments[] = $appointment;
                $currentStart = $endTime;
            }
        });

        return [
            'batch_id' => $batchId,
            'appointments' => $appointments,
        ];
    }

    private function calculateFreeWindows($availableSlots, $bookedAppointments, string $date): array
    {
        $freeWindows = [];
        foreach ($availableSlots as $slot) {
            $slotStart = Carbon::parse($date . ' ' . $slot->start_time);
            $slotEnd = Carbon::parse($date . ' ' . $slot->end_time);

            $conflicting = $bookedAppointments->filter(function ($apt) use ($slotStart, $slotEnd) {
                $aptStart = Carbon::parse($apt->date->format('Y-m-d') . ' ' . $apt->start_time);
                $aptEnd = Carbon::parse($apt->date->format('Y-m-d') . ' ' . $apt->end_time);
                return $slotStart->lessThan($aptEnd) && $slotEnd->greaterThan($aptStart);
            });

            if ($conflicting->isEmpty()) {
                $freeWindows[] = [
                    'start' => $slot->start_time,
                    'end' => $slot->end_time,
                ];
            }
        }

        $merged = [];
        foreach ($freeWindows as $window) {
            if (empty($merged)) {
                $merged[] = $window;
            } else {
                $last = &$merged[count($merged) - 1];
                $lastEnd = Carbon::parse($date . ' ' . $last['end']);
                $currStart = Carbon::parse($date . ' ' . $window['start']);
                if ($lastEnd->equalTo($currStart)) {
                    $last['end'] = $window['end'];
                } else {
                    $merged[] = $window;
                }
            }
        }

        return $merged;
    }
}
