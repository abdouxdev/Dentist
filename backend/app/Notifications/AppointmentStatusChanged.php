<?php

namespace App\Notifications;

use App\Models\Appointment;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class AppointmentStatusChanged extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public Appointment $appointment,
        public string $status,
    ) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $isConfirmed = $this->status === 'confirmed';
        $subject = $isConfirmed ? 'تم تأكيد موعدك - My Den Tal Clinic' : 'تم إلغاء الموعد - My Den Tal Clinic';

        return (new MailMessage)
            ->subject($subject)
            ->markdown('emails.appointment-status-changed', [
                'appointment' => $this->appointment,
                'status' => $this->status,
            ]);
    }

    public function toDatabase(object $notifiable): array
    {
        $message = $this->status === 'confirmed'
            ? 'تم تأكيد موعدك بتاريخ ' . $this->appointment->date->format('Y-m-d')
            : 'تم إلغاء الموعد بتاريخ ' . $this->appointment->date->format('Y-m-d');

        $data = [
            'appointment_id' => $this->appointment->id,
            'type' => 'appointment_status_changed',
            'status' => $this->status,
            'message' => $message,
        ];

        if ($this->status === 'cancelled' && $this->appointment->cancellation_reason) {
            $data['cancellation_reason'] = $this->appointment->cancellation_reason;
        }

        return $data;
    }
}
