import { Link, usePage } from '@inertiajs/react';
import axios from 'axios';
import { PropsWithChildren, ReactNode, useEffect, useRef, useState } from 'react';

interface UserWithRole {
    id: number;
    name: string;
    email: string;
    role?: 'doctor' | 'patient';
}

const navTranslations = {
    ar: {
        dashboard: 'لوحة التحكم',
        appointments: 'المواعيد',
        myAppointments: 'مواعيدي',
        patients: 'المرضى',
        family: 'العائلة',
        bookNew: 'حجز موعد',
        profile: 'الملف الشخصي',
        logout: 'تسجيل الخروج',
        doctorBadge: '👩‍⚕️ طبيبة',
        patientBadge: '👤 مريض',
    },
    fr: {
        dashboard: 'Tableau de bord',
        appointments: 'Rendez-vous',
        myAppointments: 'Mes rendez-vous',
        patients: 'Patients',
        family: 'Famille',
        bookNew: 'Prendre RDV',
        profile: 'Mon profil',
        logout: 'Déconnexion',
        doctorBadge: '👩‍⚕️ Médecin',
        patientBadge: '👤 Patient',
    },
};

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const { props } = usePage();
    const user = props.auth.user as UserWithRole;
    const isDoctor = user.role === 'doctor';
    const isPatient = user.role === 'patient';
    const initialLocale = (props as any).locale || 'ar';

    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [lang, setLang] = useState<'ar' | 'fr'>(initialLocale);
    const t = navTranslations[lang];
    const isRtl = lang === 'ar';
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const switchLang = (newLang: 'ar' | 'fr') => {
        setLang(newLang);
        document.cookie = `locale=${newLang};path=/;max-age=31536000`;
        if (user) {
            axios.patch('/profile/locale', { locale: newLang }).catch(() => {});
        }
    };

    return (
        <div className="min-h-screen bg-gray-50" dir={isRtl ? 'rtl' : 'ltr'} style={{ fontFamily: "'Cairo', 'Poppins', sans-serif" }}>
            {/* ── NAVBAR ─────────────────────────────────────────────────── */}
            <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white shadow-sm shadow-gray-100">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">

                        {/* Logo + Nav links */}
                        <div className="flex items-center gap-8">
                            <Link href="/" className="flex items-center gap-2 group">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 shadow-md transition-transform group-hover:scale-110">
                                    <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                                    </svg>
                                </div>
                                <span className="hidden text-sm font-extrabold text-gray-800 sm:block">
                                    {lang === 'ar' ? 'عيادة الحميز' : 'Cabinet El Hamiz'}
                                </span>
                            </Link>

                            {/* Desktop nav links */}
                            <div className="hidden items-center gap-1 sm:flex">
                                {isDoctor && (
                                    <>
                                        <NavItem href={route('doctor.dashboard')} active={route().current('doctor.dashboard')}>{t.dashboard}</NavItem>
                                        <NavItem href={route('doctor.appointments')} active={route().current('doctor.appointments*')}>{t.appointments}</NavItem>
                                        <NavItem href={route('doctor.patients')} active={route().current('doctor.patients*')}>{t.patients}</NavItem>
                                    </>
                                )}
                                {isPatient && (
                                    <>
                                        <NavItem href={route('patient.dashboard')} active={route().current('patient.dashboard')}>{t.dashboard}</NavItem>
                                        <NavItem href={route('patient.appointments')} active={route().current('patient.appointments*')}>{t.myAppointments}</NavItem>
                                        <NavItem href={route('patient.family.index')} active={route().current('patient.family*')}>{t.family}</NavItem>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Right side */}
                        <div className="flex items-center gap-3">
                            {/* Book button for patient */}
                            {isPatient && (
                                <Link href={route('patient.appointments.create')} className="hidden sm:flex btn-primary !py-2 !px-4 !text-sm">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    {t.bookNew}
                                </Link>
                            )}

                            {/* Language toggle */}
                            <div className="flex items-center rounded-full border border-gray-200 bg-gray-50 p-0.5">
                                <button onClick={() => switchLang('ar')} className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${lang === 'ar' ? 'bg-primary-600 text-white shadow' : 'text-gray-500'}`}>AR</button>
                                <button onClick={() => switchLang('fr')} className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${lang === 'fr' ? 'bg-primary-600 text-white shadow' : 'text-gray-500'}`}>FR</button>
                            </div>

                            {/* User dropdown */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:border-primary-300 hover:shadow-md"
                                >
                                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg text-white text-xs font-bold ${isDoctor ? 'bg-gradient-to-br from-secondary-500 to-secondary-700' : 'bg-gradient-to-br from-primary-500 to-primary-700'}`}>
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden max-w-28 truncate sm:block">{user.name}</span>
                                    <span className={`hidden rounded-full px-2 py-0.5 text-xs font-bold sm:block ${isDoctor ? 'bg-secondary-100 text-secondary-700' : 'bg-primary-100 text-primary-700'}`}>
                                        {isDoctor ? t.doctorBadge : isPatient ? t.patientBadge : ''}
                                    </span>
                                    <svg className={`h-4 w-4 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown */}
                                {dropdownOpen && (
                                    <div className="absolute end-0 top-full mt-2 w-52 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl z-50">
                                        <div className="border-b border-gray-100 px-4 py-3">
                                            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                        </div>
                                        <Link href={route('profile.edit')} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                            </svg>
                                            {t.profile}
                                        </Link>
                                        <Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                                            </svg>
                                            {t.logout}
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Mobile menu button */}
                            <button
                                className="sm:hidden rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50"
                                onClick={() => setMobileOpen(!mobileOpen)}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    {mobileOpen
                                        ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                                    }
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileOpen && (
                    <div className="border-t border-gray-100 bg-white px-4 py-4 sm:hidden space-y-1">
                        {isDoctor && (
                            <>
                                <MobileNavItem href={route('doctor.dashboard')}>{t.dashboard}</MobileNavItem>
                                <MobileNavItem href={route('doctor.appointments')}>{t.appointments}</MobileNavItem>
                                <MobileNavItem href={route('doctor.patients')}>{t.patients}</MobileNavItem>
                            </>
                        )}
                        {isPatient && (
                            <>
                                <MobileNavItem href={route('patient.dashboard')}>{t.dashboard}</MobileNavItem>
                                <MobileNavItem href={route('patient.appointments')}>{t.myAppointments}</MobileNavItem>
                                <MobileNavItem href={route('patient.family.index')}>{t.family}</MobileNavItem>
                                <MobileNavItem href={route('patient.appointments.create')}>{t.bookNew}</MobileNavItem>
                            </>
                        )}
                        <div className="border-t border-gray-100 pt-3 mt-3 space-y-1">
                            <MobileNavItem href={route('profile.edit')}>{t.profile}</MobileNavItem>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="block w-full rounded-lg px-4 py-2.5 text-right text-sm font-semibold text-red-600 hover:bg-red-50"
                            >
                                {t.logout}
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* ── HEADER ─────────────────────────────────────────────────── */}
            {header && (
                <div className="border-b border-gray-100 bg-white shadow-sm">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </div>
            )}

            {/* ── MAIN ───────────────────────────────────────────────────── */}
            <main className="min-h-[calc(100vh-4rem)]">
                {children}
            </main>
        </div>
    );
}

function NavItem({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                active
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
        >
            {children}
        </Link>
    );
}

function MobileNavItem({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            {children}
        </Link>
    );
}
