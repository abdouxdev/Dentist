<?php

namespace App\Notifications;

use App\Models\Appointment;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class AppointmentBooked extends Notification implements ShouldQueue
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
        $doctorName = $this->appointment->doctor->name;

        return (new MailMessage)
            ->subject('تأكيد حجز موعد - My Den Tal Clinic')
            ->markdown('emails.appointment-booked', [
                'appointment' => $this->appointment,
            ]);
    }

    public function toDatabase(object $notifiable): array
    {
        return [
            'appointment_id' => $this->appointment->id,
            'type' => 'appointment_booked',
            'message' => 'تم حجز موعدك بنجاح بتاريخ ' . $this->appointment->date->format('Y-m-d') . ' الساعة ' . \Carbon\Carbon::parse($this->appointment->start_time)->format('H:i'),
        ];
    }
}
