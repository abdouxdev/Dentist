<?php

namespace App\Policies;

use App\Models\Appointment;
use App\Models\User;

class AppointmentPolicy
{
    public function view(User $user, Appointment $appointment): bool
    {
        if ($user->isDoctor()) {
            return $appointment->doctor_id === $user->id;
        }

        $patient = $user->patients()->first();
        if (!$patient) {
            return false;
        }

        if ($appointment->patient_id === $patient->id) {
            return true;
        }

        if ($appointment->family_group_id && $patient->family_group_id) {
            $familyGroup = $patient->familyGroup;
            if ($familyGroup && $familyGroup->primary_patient_id === $patient->id) {
                return $appointment->family_group_id === $patient->family_group_id;
            }
        }

        return false;
    }

    public function create(User $user): bool
    {
        return $user->isPatient() && $user->patients()->exists();
    }

    public function update(User $user, Appointment $appointment): bool
    {
        return $this->view($user, $appointment);
    }

    public function cancel(User $user, Appointment $appointment): bool
    {
        if ($user->isDoctor()) {
            return $appointment->doctor_id === $user->id;
        }

        $patient = $user->patients()->first();
        if (!$patient) {
            return false;
        }

        if ($appointment->patient_id === $patient->id) {
            return true;
        }

        if ($appointment->family_group_id && $patient->family_group_id) {
            $familyGroup = $patient->familyGroup;
            if ($familyGroup && $familyGroup->primary_patient_id === $patient->id) {
                return $appointment->family_group_id === $patient->family_group_id;
            }
        }

        return false;
    }
}
