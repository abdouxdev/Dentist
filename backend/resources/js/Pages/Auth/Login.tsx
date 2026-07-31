import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

const t = {
    ar: {
        title: 'تسجيل الدخول',
        subtitle: 'مرحباً بعودتك إلى عيادة الحميز',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        remember: 'تذكرني',
        forgot: 'نسيت كلمة المرور؟',
        login: 'تسجيل الدخول',
        loggingIn: 'جارٍ الدخول...',
        noAccount: 'ليس لديك حساب؟',
        register: 'إنشاء حساب',
        doctorNote: '🩺 للطبيبة: استخدمي بريد doctor@mydentalclinic.dz',
    },
    fr: {
        title: 'Connexion',
        subtitle: 'Bienvenue au Cabinet El Hamiz',
        email: 'Email',
        password: 'Mot de passe',
        remember: 'Se souvenir de moi',
        forgot: 'Mot de passe oublié ?',
        login: 'Se connecter',
        loggingIn: 'Connexion en cours...',
        noAccount: 'Pas encore de compte ?',
        register: 'Créer un compte',
        doctorNote: '🩺 Docteur: utilisez doctor@mydentalclinic.dz',
    },
};

export default function Login({ status, canResetPassword }: { status?: string; canResetPassword: boolean }) {
    const [lang, setLang] = useState<'ar' | 'fr'>('ar');
    const txt = t[lang];
    const isRtl = lang === 'ar';

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex" dir={isRtl ? 'rtl' : 'ltr'} style={{ fontFamily: "'Cairo', 'Poppins', sans-serif" }}>
            <Head title={txt.title} />

            {/* Left Panel — Decorative */}
            <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-800">
                <div className="absolute inset-0">
                    <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-pulse-slow" />
                    <div className="absolute -bottom-20 right-10 h-64 w-64 rounded-full bg-secondary-400/20 blur-3xl" />
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                </div>
                <div className="relative flex flex-col items-center justify-center w-full p-12 text-white text-center">
                    {/* Logo */}
                    <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-sm shadow-2xl border border-white/20">
                        <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-extrabold">
                        {lang === 'ar' ? 'عيادة الدكتورة — الحميز' : 'Cabinet Dr. — El Hamiz'}
                    </h2>
                    <p className="mt-4 text-primary-200 text-lg">
                        {lang === 'ar' ? 'ابتسامتك هي أولويتنا' : 'Votre sourire est notre priorité'}
                    </p>

                    {/* Quick login hints */}
                    <div className="mt-12 w-full max-w-xs space-y-3">
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm p-4 text-right border border-white/10">
                            <p className="text-xs font-semibold text-primary-200 mb-1">{lang === 'ar' ? '👩‍⚕️ حساب الطبيبة' : '👩‍⚕️ Compte Médecin'}</p>
                            <p className="text-sm text-white font-mono">doctor@mydentalclinic.dz</p>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm p-4 text-right border border-white/10">
                            <p className="text-xs font-semibold text-primary-200 mb-1">{lang === 'ar' ? '👤 حساب مريض تجريبي' : '👤 Compte Patient test'}</p>
                            <p className="text-sm text-white font-mono">patient@test.com</p>
                        </div>
                        <p className="text-xs text-primary-300">{lang === 'ar' ? 'كلمة السر: password' : 'Mot de passe: password'}</p>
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

                    {/* Header */}
                    <div className="mb-8">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 shadow-lg transition-transform group-hover:scale-110">
                                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                                </svg>
                            </div>
                            <span className="text-sm font-bold text-gray-700">{lang === 'ar' ? 'عيادة الحميز' : 'Cabinet El Hamiz'}</span>
                        </Link>
                        <h1 className="text-2xl font-extrabold text-gray-900">{txt.title}</h1>
                        <p className="mt-1 text-sm text-gray-500">{txt.subtitle}</p>
                    </div>

                    {/* Status */}
                    {status && (
                        <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-700">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="form-label">{txt.email}</label>
                            <input
                                id="email"
                                type="email"
                                className="form-input"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                autoFocus
                                autoComplete="username"
                                dir="ltr"
                                placeholder="example@email.com"
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <label className="form-label mb-0">{txt.password}</label>
                                {canResetPassword && (
                                    <Link href={route('password.request')} className="text-xs font-semibold text-primary-600 hover:text-primary-700 transition">
                                        {txt.forgot}
                                    </Link>
                                )}
                            </div>
                            <input
                                id="password"
                                type="password"
                                className="form-input"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                autoComplete="current-password"
                                dir="ltr"
                            />
                            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                        </div>

                        {/* Remember me */}
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked as false)}
                            />
                            <span className="text-sm text-gray-600">{txt.remember}</span>
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="btn-primary w-full"
                        >
                            {processing ? (
                                <>
                                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    {txt.loggingIn}
                                </>
                            ) : txt.login}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        {txt.noAccount}{' '}
                        <Link href={route('register')} className="font-semibold text-primary-600 hover:text-primary-700 transition">
                            {txt.register}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
