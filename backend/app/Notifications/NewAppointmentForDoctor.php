<?php

namespace App\Notifications;

use App\Models\Appointment;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewAppointmentForDoctor extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public Appointment $appointment,
    ) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $patientName = $this->appointment->patient->user->name;

        return (new MailMessage)
            ->subject('موعد جديد - My Den Tal Clinic')
            ->markdown('emails.new-appointment-doctor', [
                'appointment' => $this->appointment,
            ]);
    }

    public function toDatabase(object $notifiable): array
    {
        return [
            'appointment_id' => $this->appointment->id,
            'type' => 'new_appointment_for_doctor',
            'patient_name' => $this->appointment->patient->user->name,
            'date' => $this->appointment->date->format('Y-m-d'),
            'start_time' => $this->appointment->start_time,
            'message' => 'تم حجز موعد جديد من قبل المريض ' . $this->appointment->patient->user->name,
        ];
    }
}
