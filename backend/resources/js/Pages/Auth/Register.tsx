import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

const t = {
    ar: {
        title: 'إنشاء حساب جديد',
        subtitle: 'انضم إلى عائلة عيادة الحميز',
        name: 'الاسم الكامل',
        namePlaceholder: 'أدخل اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'example@email.com',
        phone: 'رقم الهاتف',
        phonePlaceholder: '05XXXXXXXX',
        bookingType: 'نوع الحساب',
        single: 'فردي — لحجز موعد شخصي',
        family: 'عائلي — لحجز مواعيد لأفراد العائلة',
        password: 'كلمة المرور',
        passwordConfirm: 'تأكيد كلمة المرور',
        register: 'إنشاء الحساب',
        registering: 'جارٍ التسجيل...',
        haveAccount: 'لديك حساب بالفعل؟',
        login: 'تسجيل الدخول',
    },
    fr: {
        title: 'Créer un compte',
        subtitle: 'Rejoignez la famille du Cabinet El Hamiz',
        name: 'Nom complet',
        namePlaceholder: 'Entrez votre nom complet',
        email: 'Email',
        emailPlaceholder: 'example@email.com',
        phone: 'Téléphone',
        phonePlaceholder: '05XXXXXXXX',
        bookingType: 'Type de compte',
        single: 'Individuel — Pour prendre rendez-vous personnellement',
        family: 'Familial — Pour prendre rdv pour la famille',
        password: 'Mot de passe',
        passwordConfirm: 'Confirmer le mot de passe',
        register: 'Créer le compte',
        registering: 'Création en cours...',
        haveAccount: 'Vous avez déjà un compte ?',
        login: 'Se connecter',
    },
};

export default function Register() {
    const [lang, setLang] = useState<'ar' | 'fr'>('ar');
    const txt = t[lang];
    const isRtl = lang === 'ar';

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        booking_type: 'single',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div className="min-h-screen flex" dir={isRtl ? 'rtl' : 'ltr'} style={{ fontFamily: "'Cairo', 'Poppins', sans-serif" }}>
            <Head title={txt.title} />

            {/* Left Panel — Decorative */}
            <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-secondary-700">
                <div className="absolute inset-0">
                    <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-secondary-400/20 blur-3xl" />
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                </div>
                <div className="relative flex flex-col items-center justify-center p-12 text-white text-center" dir={isRtl ? 'rtl' : 'ltr'}>
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm mb-8 shadow-2xl">
                        <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-extrabold leading-tight">
                        {lang === 'ar' ? 'عيادة الدكتورة — الحميز' : 'Cabinet Dr. — El Hamiz'}
                    </h2>
                    <p className="mt-4 text-primary-100 text-lg leading-relaxed">
                        {lang === 'ar' ? 'احجز موعدك بكل سهولة وسرعة' : 'Prenez rendez-vous facilement et rapidement'}
                    </p>
                    <div className="mt-10 grid grid-cols-2 gap-4 w-full max-w-xs">
                        {(lang === 'ar'
                            ? ['✅ حجز سريع', '📋 سجلك الطبي', '🔔 تذكيرات', '👨‍👩‍👧 حجز عائلي']
                            : ['✅ Réservation rapide', '📋 Dossier médical', '🔔 Rappels', '👨‍👩‍👧 Réservation famille']
                        ).map((item, i) => (
                            <div key={i} className="rounded-xl bg-white/10 backdrop-blur-sm px-3 py-2 text-sm font-medium text-white/90">{item}</div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel — Form */}
            <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-8 lg:px-12 bg-gray-50">
                <div className="mx-auto w-full max-w-md">
                    {/* Language toggle */}
                    <div className="flex justify-end mb-6">
                        <div className="flex items-center rounded-full border border-gray-200 bg-white p-0.5 shadow-sm">
                            <button onClick={() => setLang('ar')} className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${lang === 'ar' ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'}`}>AR</button>
                            <button onClick={() => setLang('fr')} className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${lang === 'fr' ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'}`}>FR</button>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-2xl font-extrabold text-gray-900">{txt.title}</h1>
                        <p className="mt-1 text-sm text-gray-500">{txt.subtitle}</p>
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="form-label">{txt.name}</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder={txt.namePlaceholder}
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                required
                                autoFocus
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="form-label">{txt.email}</label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder={txt.emailPlaceholder}
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                required
                                dir="ltr"
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="form-label">{txt.phone} <span className="text-gray-400 font-normal">({lang === 'ar' ? 'اختياري' : 'optionnel'})</span></label>
                            <input
                                type="tel"
                                className="form-input"
                                placeholder={txt.phonePlaceholder}
                                value={data.phone}
                                onChange={e => setData('phone', e.target.value)}
                                dir="ltr"
                            />
                            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                        </div>

                        {/* Booking Type */}
                        <div>
                            <label className="form-label">{txt.bookingType}</label>
                            <div className="grid grid-cols-2 gap-3 mt-1">
                                <button
                                    type="button"
                                    onClick={() => setData('booking_type', 'single')}
                                    className={`flex flex-col items-start rounded-xl border-2 p-4 text-right transition-all duration-200 ${
                                        data.booking_type === 'single'
                                            ? 'border-primary-600 bg-primary-50 shadow-sm'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <span className="text-xl mb-1">👤</span>
                                    <span className={`text-xs font-semibold leading-tight ${data.booking_type === 'single' ? 'text-primary-700' : 'text-gray-700'}`}>{txt.single}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setData('booking_type', 'family')}
                                    className={`flex flex-col items-start rounded-xl border-2 p-4 text-right transition-all duration-200 ${
                                        data.booking_type === 'family'
                                            ? 'border-primary-600 bg-primary-50 shadow-sm'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <span className="text-xl mb-1">👨‍👩‍👧</span>
                                    <span className={`text-xs font-semibold leading-tight ${data.booking_type === 'family' ? 'text-primary-700' : 'text-gray-700'}`}>{txt.family}</span>
                                </button>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">{txt.password}</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    required
                                    dir="ltr"
                                />
                                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                            </div>
                            <div>
                                <label className="form-label">{txt.passwordConfirm}</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={data.password_confirmation}
                                    onChange={e => setData('password_confirmation', e.target.value)}
                                    required
                                    dir="ltr"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="btn-primary w-full mt-2"
                        >
                            {processing ? (
                                <>
                                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    {txt.registering}
                                </>
                            ) : txt.register}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        {txt.haveAccount}{' '}
                        <Link href={route('login')} className="font-semibold text-primary-600 hover:text-primary-700 transition">
                            {txt.login}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
