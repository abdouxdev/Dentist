{{ $slot }}

{{-- Footer --}}
{{ Illuminate\Mail\Markdown::parse($footer ?? '') }}

---
{{ '© ' . date('Y') . ' My Den Tal Clinic. جميع الحقوق محفوظة.' }}

My Den Tal Clinic
العنوان: شارع العيادة، المدينة
هاتف: +966 123 456 789
بريد إلكتروني: info@mydentalclinic.com
