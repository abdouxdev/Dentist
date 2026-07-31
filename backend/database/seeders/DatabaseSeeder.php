<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\AvailabilitySlot;
use App\Models\FamilyGroup;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ─── Doctor ──────────────────────────────────────
        $doctor = User::factory()->create([
            'name'     => 'د. مريم بن علي',
            'email'    => 'doctor@mydentalclinic.dz',
            'password' => bcrypt('password'),
            'role'     => 'doctor',
            'locale'   => 'ar',
            'phone'    => '0555000000',
        ]);

        // ─── Test Patient (Primary - Father/Mother) ──────
        $patientUser = User::factory()->create([
            'name'     => 'أحمد بن علي',
            'email'    => 'patient@test.com',
            'password' => bcrypt('password'),
            'role'     => 'patient',
            'locale'   => 'ar',
            'phone'    => '0555111111',
        ]);

        // Family Group
        $familyGroup = FamilyGroup::create([
            'name'               => 'عائلة بن علي',
            'primary_patient_id' => 1,
            'phone'              => '0555111111',
        ]);

        // Primary Patient
        $primaryPatient = Patient::create([
            'user_id'                 => $patientUser->id,
            'first_name'              => 'أحمد',
            'last_name'               => 'بن علي',
            'phone'                   => '0555111111',
            'email'                   => 'patient@test.com',
            'family_group_id'         => $familyGroup->id,
            'is_family_member'        => false,
            'relationship_to_primary' => 'self',
        ]);

        $familyGroup->update(['primary_patient_id' => $primaryPatient->id]);

        // ─── Family Members ───────────────────────────────
        $spouse = Patient::create([
            'user_id'                 => null,
            'first_name'              => 'فاطمة',
            'last_name'               => 'بن علي',
            'phone'                   => '0555222222',
            'date_of_birth'           => '1985-06-15',
            'family_group_id'         => $familyGroup->id,
            'is_family_member'        => true,
            'relationship_to_primary' => 'spouse',
        ]);

        $child1 = Patient::create([
            'user_id'                 => null,
            'first_name'              => 'مريم',
            'last_name'               => 'بن علي',
            'phone'                   => '0555111111',
            'date_of_birth'           => '2015-03-20',
            'family_group_id'         => $familyGroup->id,
            'is_family_member'        => true,
            'relationship_to_primary' => 'child',
        ]);

        $child2 = Patient::create([
            'user_id'                 => null,
            'first_name'              => 'يوسف',
            'last_name'               => 'بن علي',
            'phone'                   => '0555111111',
            'date_of_birth'           => '2018-08-10',
            'family_group_id'         => $familyGroup->id,
            'is_family_member'        => true,
            'relationship_to_primary' => 'child',
        ]);

        // Additional independent patient (no family)
        $indieUser = User::factory()->create([
            'name'     => 'سارة محمد',
            'email'    => 'sara@test.com',
            'password' => bcrypt('password'),
            'role'     => 'patient',
            'locale'   => 'fr',
            'phone'    => '0555333333',
        ]);

        $indiePatient = Patient::create([
            'user_id'    => $indieUser->id,
            'first_name' => 'سارة',
            'last_name'  => 'محمد',
            'phone'      => '0555333333',
            'email'      => 'sara@test.com',
        ]);

        // ─── Availability Slots ───────────────────────────
        // Monday to Thursday (day_of_week: 1-4)
        foreach (range(1, 4) as $day) {
            // Morning
            AvailabilitySlot::create([
                'doctor_id'    => $doctor->id,
                'day_of_week'  => $day,
                'start_time'   => '08:00:00',
                'end_time'     => '12:00:00',
                'is_available' => true,
            ]);
            // Afternoon
            AvailabilitySlot::create([
                'doctor_id'    => $doctor->id,
                'day_of_week'  => $day,
                'start_time'   => '14:00:00',
                'end_time'     => '17:30:00',
                'is_available' => true,
            ]);
        }
        // Saturday (day_of_week: 6)
        AvailabilitySlot::create([
            'doctor_id'    => $doctor->id,
            'day_of_week'  => 6,
            'start_time'   => '09:00:00',
            'end_time'     => '14:00:00',
            'is_available' => true,
        ]);

        // ─── Appointments ─────────────────────────────────
        $today = now();
        $types = ['فحص شامل', 'حشو أسنان', 'تبييض', 'تنظيف', 'تقويم'];

        // Primary patient's appointments
        Appointment::create([
            'patient_id'  => $primaryPatient->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->addDays(1)->toDateString(),
            'start_time'  => '09:00:00',
            'end_time'    => '09:30:00',
            'type'        => $types[0],
            'status'      => 'confirmed',
            'notes'       => 'فحص روتيني سنوي',
        ]);

        Appointment::create([
            'patient_id'  => $primaryPatient->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->addDays(3)->toDateString(),
            'start_time'  => '14:00:00',
            'end_time'    => '14:30:00',
            'type'        => $types[1],
            'status'      => 'pending',
            'notes'       => '',
        ]);

        Appointment::create([
            'patient_id'  => $primaryPatient->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->subDays(10)->toDateString(),
            'start_time'  => '10:00:00',
            'end_time'    => '10:30:00',
            'type'        => $types[2],
            'status'      => 'confirmed',
            'notes'       => 'تبييض ناجح',
        ]);

        Appointment::create([
            'patient_id'  => $primaryPatient->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->toDateString(),
            'start_time'  => '11:00:00',
            'end_time'    => '11:30:00',
            'type'        => $types[3],
            'status'      => 'pending',
            'notes'       => 'تنظيف دوري',
        ]);

        // Child appointments
        Appointment::create([
            'patient_id'  => $child1->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->addDays(1)->toDateString(),
            'start_time'  => '09:30:00',
            'end_time'    => '10:00:00',
            'type'        => $types[0],
            'status'      => 'confirmed',
            'notes'       => 'فحص أولي لمريم',
        ]);

        Appointment::create([
            'patient_id'  => $child2->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->addDays(1)->toDateString(),
            'start_time'  => '10:00:00',
            'end_time'    => '10:30:00',
            'type'        => $types[0],
            'status'      => 'confirmed',
            'notes'       => 'فحص أولي ليوسف',
        ]);

        // Independent patient appointments
        Appointment::create([
            'patient_id'  => $indiePatient->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->addDays(2)->toDateString(),
            'start_time'  => '14:00:00',
            'end_time'    => '14:30:00',
            'type'        => $types[4],
            'status'      => 'pending',
            'notes'       => 'استشارة تقويم',
        ]);

        Appointment::create([
            'patient_id'  => $indiePatient->id,
            'doctor_id'   => $doctor->id,
            'date'        => $today->copy()->subDays(5)->toDateString(),
            'start_time'  => '11:00:00',
            'end_time'    => '11:30:00',
            'type'        => $types[3],
            'status'      => 'confirmed',
            'notes'       => '',
        ]);
    }
}
