@component('mail::message')
# تأكيد حجز موعد

مرحباً {{ $appointment->patient->user->name }}،

تم حجز موعدك في عيادة **My Den Tal Clinic** بنجاح. فيما يلي تفاصيل الموعد:

@component('mail::panel')
**التاريخ:** {{ $appointment->date->format('Y-m-d') }}
**الوقت:** {{ \Carbon\Carbon::parse($appointment->start_time)->format('H:i') }}
**الطبيب:** د. {{ $appointment->doctor->name }}
**النوع:** {{ $appointment->type }}
@endcomponent

سيتم إعلامك عند تأكيد الموعد من قبل الطبيب.

@component('mail::button', ['url' => route('patient.appointments')])
عرض مواعيدي
@endcomponent

شكراً لاختيارك My Den Tal Clinic،
فريق العيادة

@slot('subcopy')
إذا واجهت أي مشكلة، يرجى الرد على هذا البريد الإلكتروني.
@endslot
@endcomponent
