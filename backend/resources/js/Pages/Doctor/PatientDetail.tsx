import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

interface Appointment {
    id: number;
    date: string;
    time: string;
    type: string;
    status: string;
    notes?: string;
}

interface Patient {
    id: number;
    name: string;
    email: string;
    phone: string;
    gender?: string;
    date_of_birth?: string;
    address?: string;
    notes?: string;
    created_at: string;
}

interface PatientDetailProps {
    patient: Patient;
    appointments: Appointment[];
}

export default function PatientDetail({ patient, appointments }: PatientDetailProps) {
    const [lang, setLang] = useState<'ar' | 'fr'>('ar');
    const isRtl = lang === 'ar';

    const statusColors: Record<string, string> = {
        pending:   'badge-pending',
        confirmed: 'badge-confirmed',
        cancelled: 'badge-cancelled',
    };
    const statusLabels: Record<string, string> = {
        pending: 'معلق', confirmed: 'مؤكد', cancelled: 'ملغي',
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href={route('doctor.patients')} className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition">
                            <svg className={`h-5 w-5 text-gray-600 ${isRtl ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                        </Link>
                        <div>
                            <h2 className="text-xl font-extrabold text-gray-900">ملف المريض / Dossier Patient</h2>
                            <p className="text-sm text-gray-500">{patient.name}</p>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title={`ملف المريض - ${patient.name}`} />

            <div className="py-8" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* ── Left Sidebar (Patient Info) ── */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="card text-center">
                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white text-3xl font-extrabold shadow-lg mb-4">
                                    {patient.name.charAt(0)}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{patient.name}</h3>
                                <p className="text-sm text-gray-500 mb-6">{patient.email}</p>

                                <div className="space-y-4 text-start">
                                    {patient.phone && (
                                        <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50">
                                                <svg className="h-4 w-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                                </svg>
                                            </div>
                                            <span className="text-sm font-semibold text-gray-700" dir="ltr">{patient.phone}</span>
                                        </div>
                                    )}
                                    {patient.date_of_birth && (
                                        <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50">
                                                <svg className="h-4 w-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-1.5-.75" />
                                                </svg>
                                            </div>
                                            <span className="text-sm font-semibold text-gray-700">{patient.date_of_birth}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50">
                                            <svg className="h-4 w-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700">تاريخ التسجيل: {patient.created_at}</span>
                                    </div>
                                    {patient.notes && (
                                        <div className="border-t border-gray-100 pt-4">
                                            <p className="text-xs font-bold text-gray-500 mb-2">ملاحظات إضافية / Notes</p>
                                            <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800 border border-amber-100">
                                                {patient.notes}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* ── Right Sidebar (Appointments History) ── */}
                        <div className="lg:col-span-2">
                            <div className="card">
                                <div className="mb-6 flex items-center justify-between">
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        <span className="text-2xl">🗓️</span>
                                        تاريخ الزيارات / Historique des visites
                                    </h3>
                                    <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-bold text-primary-700">
                                        {appointments.length} زيارات
                                    </span>
                                </div>

                                {appointments.length === 0 ? (
                                    <div className="py-16 text-center">
                                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
                                            <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <p className="mt-4 text-lg font-semibold text-gray-600">لا توجد زيارات سابقة</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {appointments.map(apt => (
                                            <div key={apt.id} className="rounded-2xl border border-gray-100 p-5 transition-all hover:border-primary-200 hover:bg-gray-50/50">
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <span className="text-lg font-bold text-gray-900">{apt.type}</span>
                                                            <span className={statusColors[apt.status] ?? 'badge-pending'}>
                                                                {statusLabels[apt.status] ?? apt.status}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                                            <span className="flex items-center gap-1">
                                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                                                </svg>
                                                                {apt.date}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                                {apt.time}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                {apt.notes && (
                                                    <div className="mt-4 rounded-xl bg-white p-3 text-sm text-gray-600 border border-gray-100">
                                                        <span className="font-semibold text-gray-900 me-2">ملاحظات:</span>
                                                        {apt.notes}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
