@component('mail::message')
# موعد جديد

مرحباً د. {{ $appointment->doctor->name }}،

تم حجز موعد جديد من قبل المريض **{{ $appointment->patient->user->name }}**. فيما يلي تفاصيل الموعد:

@component('mail::panel')
**المريض:** {{ $appointment->patient->user->name }}
**التاريخ:** {{ $appointment->date->format('Y-m-d') }}
**الوقت:** {{ \Carbon\Carbon::parse($appointment->start_time)->format('H:i') }}
**النوع:** {{ $appointment->type }}
**ملاحظات:** {{ $appointment->notes ?? 'لا يوجد' }}
@endcomponent

يرجى مراجعة الموعد وتأكيده أو إلغائه في أقرب وقت.

@component('mail::button', ['url' => route('doctor.appointments')])
إدارة المواعيد
@endcomponent

شكراً لك،
فريق My Den Tal Clinic

@slot('subcopy')
هذا بريد إلكتروني تلقائي، يرجى عدم الرد عليه.
@endslot
@endcomponent
