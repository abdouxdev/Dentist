@component('mail::message')
@if ($status === 'confirmed')
# تم تأكيد الموعد

مرحباً {{ $appointment->patient->user->name }}،

تم تأكيد موعدك في عيادة **My Den Tal Clinic**. فيما يلي تفاصيل الموعد المؤكد:

@component('mail::panel')
**التاريخ:** {{ $appointment->date->format('Y-m-d') }}
**الوقت:** {{ \Carbon\Carbon::parse($appointment->start_time)->format('H:i') }}
**الطبيب:** د. {{ $appointment->doctor->name }}
**النوع:** {{ $appointment->type }}
**الحالة:** ✅ مؤكد
@endcomponent

يرجى الحضور في الموعد المحدد.

@component('mail::button', ['url' => route('patient.appointments')])
عرض مواعيدي
@endcomponent
@else
# تم إلغاء الموعد

مرحباً {{ $appointment->patient->user->name }}،

نأسف لإبلاغك أنه تم إلغاء الموعد التالي:

@component('mail::panel')
**التاريخ:** {{ $appointment->date->format('Y-m-d') }}
**الوقت:** {{ \Carbon\Carbon::parse($appointment->start_time)->format('H:i') }}
**الطبيب:** د. {{ $appointment->doctor->name }}
**النوع:** {{ $appointment->type }}
**الحالة:** ❌ ملغي
@if ($appointment->cancellation_reason)
**سبب الإلغاء:** {{ $appointment->cancellation_reason }}
@endif
@endcomponent

نعتذر عن أي إزعاج. يمكنك حجز موعد آخر من خلال الموقع.

@component('mail::button', ['url' => route('patient.appointments.create')])
حجز موعد جديد
@endcomponent
@endif

شكراً لاختيارك My Den Tal Clinic،
فريق العيادة

@slot('subcopy')
إذا كان لديك أي استفسار، يرجى الرد على هذا البريد الإلكتروني.
@endslot
@endcomponent
