import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

interface Appointment {
    id: number;
    patient_name: string;
    patient_phone?: string;
    time: string;
    type: string;
    status: string;
    notes?: string;
    booking_batch_id?: string;
    is_family_booking: boolean;
}

interface DoctorDashboardProps {
    todayAppointmentsCount: number;
    totalPatientsCount: number;
    pendingApprovals: number;
    confirmedToday: number;
    todayAppointments: Appointment[];
}

const statusConfig: Record<string, { label: string; className: string }> = {
    pending:   { label: 'معلق',  className: 'badge-pending' },
    confirmed: { label: 'مؤكد', className: 'badge-confirmed' },
    cancelled: { label: 'ملغي', className: 'badge-cancelled' },
};

export default function DoctorDashboard({
    todayAppointmentsCount = 0,
    totalPatientsCount = 0,
    pendingApprovals = 0,
    confirmedToday = 0,
    todayAppointments = [],
}: DoctorDashboardProps) {
    const user = (usePage().props.auth as any).user;
    const now = new Date();
    const hour = now.getHours();
    const greeting = hour < 12 ? 'صباح الخير' : hour < 18 ? 'مساء الخير' : 'مساء النور';

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900">
                            {greeting}، {user?.name ?? 'دكتورة'} 👩‍⚕️
                        </h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                            {new Date().toLocaleDateString('ar-DZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    <Link href={route('doctor.appointments')} className="btn-primary !py-2.5 !px-5 !text-sm">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" />
                        </svg>
                        كل المواعيد
                    </Link>
                </div>
            }
        >
            <Head title="لوحة تحكم الطبيبة" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-8">
                        <div className="stat-card">
                            <div className="stat-icon bg-primary-100 text-primary-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">{todayAppointmentsCount}</p>
                                <p className="text-xs text-gray-500">مواعيد اليوم</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon bg-secondary-100 text-secondary-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">{totalPatientsCount}</p>
                                <p className="text-xs text-gray-500">إجمالي المرضى</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon bg-amber-100 text-amber-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">{pendingApprovals}</p>
                                <p className="text-xs text-gray-500">بانتظار الموافقة</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon bg-emerald-100 text-emerald-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">{confirmedToday}</p>
                                <p className="text-xs text-gray-500">مؤكدة اليوم</p>
                            </div>
                        </div>
                    </div>

                    {/* Pending Alert */}
                    {pendingApprovals > 0 && (
                        <div className="mb-6 flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100">
                                    <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-amber-800">{pendingApprovals} موعد بانتظار موافقتك</p>
                                    <p className="text-xs text-amber-600">يرجى مراجعة المواعيد المعلقة</p>
                                </div>
                            </div>
                            <Link href={route('doctor.appointments')} className="btn-primary !py-2 !px-4 !text-sm !from-amber-500 !to-amber-600">
                                مراجعة
                            </Link>
                        </div>
                    )}

                    {/* Today's Appointments */}
                    <div className="card">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">مواعيد اليوم</h3>
                                <p className="text-sm text-gray-500 mt-0.5">Rendez-vous du jour</p>
                            </div>
                            <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-bold text-primary-700">
                                {todayAppointments.length}
                            </span>
                        </div>

                        {todayAppointments.length === 0 ? (
                            <div className="py-16 text-center">
                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
                                    <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                </div>
                                <p className="mt-4 text-lg font-semibold text-gray-600">لا توجد مواعيد اليوم</p>
                                <p className="mt-1 text-sm text-gray-400">Aucun rendez-vous aujourd'hui</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {todayAppointments.map(apt => {
                                    const st = statusConfig[apt.status] ?? { label: apt.status, className: 'badge-pending' };
                                    return (
                                        <div
                                            key={apt.id}
                                            className="flex items-center justify-between rounded-2xl border border-gray-100 p-4 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/30 hover:shadow-sm"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white font-bold text-lg shadow">
                                                    {apt.patient_name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-900">{apt.patient_name}</p>
                                                    <p className="text-xs text-gray-500">{apt.type}</p>
                                                    {apt.patient_phone && (
                                                        <p className="text-xs text-gray-400 mt-0.5" dir="ltr">{apt.patient_phone}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <p className="text-lg font-extrabold text-primary-600">{apt.time}</p>
                                                <div className="flex items-center justify-end gap-1 mt-1">
                                                    {apt.is_family_booking && (
                                                        <span className="rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-bold text-secondary-700">👨‍👩‍👧</span>
                                                    )}
                                                    <span className={st.className}>{st.label}</span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Quick Links */}
                    <div className="mt-6 grid grid-cols-2 gap-4">
                        <Link href={route('doctor.patients')} className="card-hover flex items-center gap-4">
                            <div className="stat-icon bg-secondary-100 text-secondary-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">قائمة المرضى</p>
                                <p className="text-xs text-gray-500">Liste des patients</p>
                            </div>
                        </Link>
                        <Link href={route('doctor.appointments')} className="card-hover flex items-center gap-4">
                            <div className="stat-icon bg-primary-100 text-primary-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">إدارة المواعيد</p>
                                <p className="text-xs text-gray-500">Gérer les rendez-vous</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
