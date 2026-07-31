import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

const translations = {
    ar: {
        clinicName: 'عيادة الدكتورة — الحميز',
        tagline: 'ابتسامتك هي أولويتنا',
        hero: 'رعاية أسنانك بأحدث التقنيات',
        heroSub: 'عيادة أسنان متكاملة في الحميز، نقدم أعلى مستويات العناية بأسنانك بيد فريق طبي متميز وبيئة نظيفة مريحة.',
        bookNow: 'احجز موعدك الآن',
        exploreServices: 'استكشف خدماتنا',
        dashboard: 'لوحة التحكم',
        login: 'تسجيل الدخول',
        register: 'إنشاء حساب',
        services: 'خدماتنا',
        servicesDesc: 'نقدم مجموعة متكاملة من خدمات طب الأسنان بأحدث التقنيات',
        about: 'عن عيادتنا',
        aboutDesc: 'نؤمن بأن الابتسامة الجميلة هي مفتاح الثقة. نقدم رعاية أسنان شاملة باستخدام أحدث التقنيات الطبية في بيئة مريحة وآمنة في قلب الحميز.',
        contact: 'اتصل بنا',
        contactDesc: 'نحن هنا للإجابة على استفساراتك',
        address: 'العنوان',
        addressVal: 'حي الحميز، وهران، الجزائر',
        phone: 'الهاتف',
        email: 'البريد الإلكتروني',
        footer: 'ابتسامتك هي أولويتنا',
        rights: 'جميع الحقوق محفوظة',
        stats: [
            { label: 'سنوات الخبرة', value: '١٠+' },
            { label: 'مرضى سعداء', value: '٥٠٠٠+' },
            { label: 'علاجات ناجحة', value: '٨٠٠٠+' },
            { label: 'تقييم المرضى', value: '٩.٨/١٠' },
        ],
        servicesList: [
            { title: 'حشو الأسنان', desc: 'حشوات تجميلية وعلاجية بأعلى جودة وأقل ألم' },
            { title: 'تقويم الأسنان', desc: 'تقويم شفاف وتقليدي لابتسامة مثالية ومستقيمة' },
            { title: 'زراعة الأسنان', desc: 'زراعة دائمة بأحدث التقنيات العالمية' },
            { title: 'تبييض الأسنان', desc: 'ابتسامة أكثر إشراقاً ونضارة في جلسة واحدة' },
            { title: 'علاج اللثة', desc: 'علاج شامل لأمراض اللثة والحفاظ على صحة الفم' },
            { title: 'تركيبات ثابتة', desc: 'تيجان وجسور وقشرة خزفية بجودة استثنائية' },
        ],
        aboutPoints: [
            'فريق طبي متميز بخبرة تزيد عن ١٠ سنوات',
            'أحدث التقنيات والمعدات الطبية',
            'بيئة نظيفة ومعقمة وفق أعلى المعايير',
            'مواعيد مرنة تناسب جدولك اليومي',
            'أسعار مناسبة مع إمكانية التقسيط',
        ],
        features: [
            { label: 'رعاية محبة', icon: '❤️' },
            { label: 'تقنيات متطورة', icon: '🔬' },
            { label: 'فريق خبير', icon: '👩‍⚕️' },
            { label: 'أسعار مناسبة', icon: '✅' },
        ],
    },
    fr: {
        clinicName: 'Cabinet Dr. — El Hamiz',
        tagline: 'Votre sourire est notre priorité',
        hero: 'Soins dentaires avec les dernières technologies',
        heroSub: 'Cabinet dentaire complet à El Hamiz. Nous offrons les meilleurs soins avec une équipe médicale qualifiée dans un environnement propre et confortable.',
        bookNow: 'Prendre rendez-vous',
        exploreServices: 'Nos services',
        dashboard: 'Tableau de bord',
        login: 'Connexion',
        register: 'Créer un compte',
        services: 'Nos Services',
        servicesDesc: 'Nous proposons une gamme complète de soins dentaires avec les dernières technologies',
        about: 'Notre Cabinet',
        aboutDesc: 'Nous croyons qu\'un beau sourire est la clé de la confiance. Nous offrons des soins dentaires complets avec les dernières technologies médicales dans un environnement confortable et sûr au cœur d\'El Hamiz.',
        contact: 'Nous contacter',
        contactDesc: 'Nous sommes là pour répondre à vos questions',
        address: 'Adresse',
        addressVal: 'Quartier El Hamiz, Oran, Algérie',
        phone: 'Téléphone',
        email: 'Email',
        footer: 'Votre sourire est notre priorité',
        rights: 'Tous droits réservés',
        stats: [
            { label: 'Années d\'exp.', value: '10+' },
            { label: 'Patients satisfaits', value: '5000+' },
            { label: 'Traitements réussis', value: '8000+' },
            { label: 'Évaluation patients', value: '9.8/10' },
        ],
        servicesList: [
            { title: 'Obturation', desc: 'Obturations esthétiques et thérapeutiques de haute qualité' },
            { title: 'Orthodontie', desc: 'Appareils transparents et traditionnels pour un sourire parfait' },
            { title: 'Implants', desc: 'Implants permanents avec les dernières techniques mondiales' },
            { title: 'Blanchiment', desc: 'Un sourire plus lumineux en une seule séance' },
            { title: 'Parodontologie', desc: 'Traitement complet des maladies des gencives' },
            { title: 'Prothèses', desc: 'Couronnes, bridges et facettes en céramique de qualité' },
        ],
        aboutPoints: [
            'Équipe médicale expérimentée depuis plus de 10 ans',
            'Dernières technologies et équipements médicaux',
            'Environnement propre et stérilisé selon les normes les plus élevées',
            'Horaires flexibles adaptés à votre emploi du temps',
            'Prix raisonnables avec possibilité d\'échelonnement',
        ],
        features: [
            { label: 'Soins attentionnés', icon: '❤️' },
            { label: 'Tech avancée', icon: '🔬' },
            { label: 'Équipe experte', icon: '👩‍⚕️' },
            { label: 'Prix raisonnables', icon: '✅' },
        ],
    },
};

const serviceIcons = [
    <svg key="fill" className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" /></svg>,
    <svg key="ortho" className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /></svg>,
    <svg key="implant" className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>,
    <svg key="white" className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>,
    <svg key="gum" className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>,
    <svg key="crown" className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
];

export default function Welcome({ auth }: PageProps) {
    const [lang, setLang] = useState<'ar' | 'fr'>('ar');
    const t = translations[lang];
    const isRtl = lang === 'ar';

    return (
        <>
            <Head title={t.clinicName} />

            <div className="min-h-screen" dir={isRtl ? 'rtl' : 'ltr'} style={{ fontFamily: "'Cairo', 'Poppins', sans-serif" }}>

                {/* ── NAVBAR ─────────────────────────────────── */}
                <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-white/80 backdrop-blur-xl shadow-sm shadow-primary-100/20">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-200 transition-transform group-hover:scale-110">
                                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <span className="text-lg font-extrabold text-gray-900">{t.clinicName}</span>
                        </Link>

                        {/* Nav Links */}
                        <nav className="hidden items-center gap-6 sm:flex">
                            <a href="#services" className="text-sm font-semibold text-gray-600 transition hover:text-primary-600">{t.services}</a>
                            <a href="#about" className="text-sm font-semibold text-gray-600 transition hover:text-primary-600">{t.about}</a>
                            <a href="#contact" className="text-sm font-semibold text-gray-600 transition hover:text-primary-600">{t.contact}</a>

                            {/* Language Toggle */}
                            <div className="flex items-center rounded-full border border-gray-200 bg-gray-50 p-0.5">
                                <button
                                    onClick={() => setLang('ar')}
                                    className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${lang === 'ar' ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'}`}
                                >AR</button>
                                <button
                                    onClick={() => setLang('fr')}
                                    className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${lang === 'fr' ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'}`}
                                >FR</button>
                            </div>

                            {auth.user ? (
                                <Link href={route('patient.dashboard')} className="btn-primary !px-4 !py-2 !text-sm">
                                    {t.dashboard}
                                </Link>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link href={route('login')} className="text-sm font-semibold text-gray-600 transition hover:text-primary-600">{t.login}</Link>
                                    <Link href={route('register')} className="btn-primary !px-4 !py-2 !text-sm">{t.register}</Link>
                                </div>
                            )}
                        </nav>

                        {/* Mobile menu button */}
                        <div className="flex items-center gap-2 sm:hidden">
                            <div className="flex items-center rounded-full border border-gray-200 bg-gray-50 p-0.5">
                                <button onClick={() => setLang('ar')} className={`rounded-full px-2 py-0.5 text-xs font-bold transition-all ${lang === 'ar' ? 'bg-primary-600 text-white' : 'text-gray-500'}`}>AR</button>
                                <button onClick={() => setLang('fr')} className={`rounded-full px-2 py-0.5 text-xs font-bold transition-all ${lang === 'fr' ? 'bg-primary-600 text-white' : 'text-gray-500'}`}>FR</button>
                            </div>
                            <Link href={route('login')} className="rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-bold text-white">{t.login}</Link>
                        </div>
                    </div>
                </header>

                {/* ── HERO ───────────────────────────────────── */}
                <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 pt-16">
                    {/* Decorative circles */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary-400/20 blur-3xl animate-pulse-slow" />
                        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-secondary-400/20 blur-3xl animate-pulse-slow" />
                        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
                    </div>

                    {/* Grid pattern */}
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

                    <div className="relative mx-auto max-w-7xl px-4 pb-32 pt-28 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-4xl text-center">
                            {/* Badge */}
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-primary-100 backdrop-blur-sm">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                                {isRtl ? 'الحميز، وهران — الجزائر' : 'El Hamiz, Oran — Algérie'}
                            </div>

                            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                {t.hero}
                            </h1>
                            <p className="mt-6 text-lg leading-8 text-primary-100/90 sm:text-xl max-w-2xl mx-auto">
                                {t.heroSub}
                            </p>

                            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                <Link href={route('register')} className="btn-secondary w-full sm:w-auto">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" />
                                    </svg>
                                    {t.bookNow}
                                </Link>
                                <a href="#services" className="group inline-flex items-center gap-2 text-base font-semibold text-white/80 transition hover:text-white">
                                    {t.exploreServices}
                                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Wave divider */}
                    <div className="absolute bottom-0 left-0 right-0">
                        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 80L60 74.7C120 69.3 240 58.7 360 53.3C480 48 600 48 720 53.3C840 58.7 960 69.3 1080 69.3C1200 69.3 1320 58.7 1380 53.3L1440 48V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#f8fafc"/>
                        </svg>
                    </div>
                </section>

                {/* ── STATS ──────────────────────────────────── */}
                <section className="bg-gray-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                            {t.stats.map((stat, i) => (
                                <div key={i} className="card-hover text-center">
                                    <p className="text-3xl font-extrabold text-primary-600 sm:text-4xl">{stat.value}</p>
                                    <p className="mt-2 text-sm font-medium text-gray-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── SERVICES ───────────────────────────────── */}
                <section id="services" className="py-24 bg-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="section-heading">{t.services}</h2>
                            <p className="section-subheading">{t.servicesDesc}</p>
                        </div>
                        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {t.servicesList.map((service, i) => (
                                <div key={i} className="group card-hover cursor-pointer">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 transition-all duration-300 group-hover:from-primary-600 group-hover:to-primary-700 group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary-200">
                                            {serviceIcons[i]}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>
                                            <p className="mt-1 text-sm leading-6 text-gray-500">{service.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── ABOUT ──────────────────────────────────── */}
                <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-primary-50/30">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid items-center gap-16 lg:grid-cols-2">
                            <div>
                                <h2 className="section-heading">{t.about}</h2>
                                <p className="mt-6 text-lg leading-8 text-gray-600">{t.aboutDesc}</p>
                                <ul className="mt-8 space-y-3">
                                    {t.aboutPoints.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary-100">
                                                <svg className="h-3.5 w-3.5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                </svg>
                                            </div>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-10">
                                    <Link href={route('register')} className="btn-primary">
                                        {t.bookNow}
                                    </Link>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-400/20 to-secondary-400/20 blur-2xl" />
                                <div className="relative grid grid-cols-2 gap-4">
                                    {t.features.map((f, i) => (
                                        <div key={i} className="card text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                            <div className="text-3xl mb-2">{f.icon}</div>
                                            <p className="text-sm font-semibold text-gray-700">{f.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── CTA BANNER ─────────────────────────────── */}
                <section className="py-16 bg-gradient-to-r from-primary-700 to-primary-900">
                    <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{t.tagline}</h2>
                        <p className="mt-4 text-primary-100">{t.heroSub}</p>
                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Link href={route('register')} className="btn-secondary">
                                {t.bookNow}
                            </Link>
                            <Link href={route('login')} className="text-primary-100 font-semibold hover:text-white transition">
                                {t.login} ←
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ── CONTACT ────────────────────────────────── */}
                <section id="contact" className="py-24 bg-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="section-heading">{t.contact}</h2>
                            <p className="section-subheading">{t.contactDesc}</p>
                        </div>
                        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
                            {[
                                {
                                    icon: <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>,
                                    title: t.address,
                                    value: t.addressVal,
                                },
                                {
                                    icon: <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>,
                                    title: t.phone,
                                    value: '+213 555 123 456',
                                    ltr: true,
                                },
                                {
                                    icon: <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>,
                                    title: t.email,
                                    value: 'contact@elhamiz-dental.dz',
                                },
                            ].map((item, i) => (
                                <div key={i} className="card-hover text-center">
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-600">
                                        {item.icon}
                                    </div>
                                    <h3 className="mt-4 font-bold text-gray-900">{item.title}</h3>
                                    <p className="mt-2 text-sm text-gray-500" dir={item.ltr ? 'ltr' : undefined}>{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── FOOTER ─────────────────────────────────── */}
                <footer className="bg-gray-900 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600">
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-extrabold text-white">{t.clinicName}</span>
                            </div>
                            <p className="mt-4 text-gray-400">{t.footer}</p>
                            <div className="mt-8 border-t border-gray-800 pt-8">
                                <p className="text-sm text-gray-500">
                                    &copy; {new Date().getFullYear()} {t.clinicName}. {t.rights}.
                                </p>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
