import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

interface Appointment {
    id: number;
    doctor_name: string;
    date: string;
    time: string;
    type: string;
    status: string;
}

interface PatientDashboardProps {
    upcomingAppointments: Appointment[];
    pastAppointments: Appointment[];
}

const statusConfig: Record<string, { label: string; labelFr: string; className: string; dot: string }> = {
    pending:   { label: 'معلق',  labelFr: 'En attente', className: 'badge-pending',   dot: 'bg-amber-400' },
    confirmed: { label: 'مؤكد', labelFr: 'Confirmé',   className: 'badge-confirmed', dot: 'bg-emerald-400' },
    cancelled: { label: 'ملغي', labelFr: 'Annulé',     className: 'badge-cancelled', dot: 'bg-red-400' },
};

function AppointmentCard({ appointment }: { appointment: Appointment }) {
    const status = statusConfig[appointment.status] ?? { label: appointment.status, labelFr: appointment.status, className: 'badge-pending', dot: 'bg-gray-400' };

    return (
        <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md hover:border-primary-200">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 font-extrabold text-lg">
                    {appointment.doctor_name.charAt(0)}
                </div>
                <div>
                    <p className="font-semibold text-gray-900">{appointment.doctor_name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{appointment.type}</p>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" />
                            </svg>
                            {appointment.date}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {appointment.time}
                        </span>
                    </div>
                </div>
            </div>
            <span className={status.className}>
                <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                {status.label}
            </span>
        </div>
    );
}

export default function PatientDashboard({
    upcomingAppointments = [],
    pastAppointments = [],
}: PatientDashboardProps) {
    const { props } = usePage();
    const user = (props.auth as any).user;
    const locale = ((props as any).locale ?? 'ar') as 'ar' | 'fr';
    const lang = locale;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900">
                            مرحباً، {user?.name?.split(' ')[0] ?? ''} 👋
                        </h2>
                        <p className="text-sm text-gray-500 mt-0.5">إليك نظرة عامة على مواعيدك</p>
                    </div>
                    <Link href={route('patient.appointments.create')} className="btn-primary !py-2.5 !px-5 !text-sm">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        حجز موعد
                    </Link>
                </div>
            }
        >
            <Head title="لوحة التحكم" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Stats */}
                    {/* Quick link to family */}
                    <div className="mb-6 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-secondary-50 to-primary-50 border border-secondary-100 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100">
                            <svg className="h-5 w-5 text-secondary-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-gray-800">👨‍👩‍👧 إدارة أفراد العائلة / Gérer la famille</p>
                            <p className="text-xs text-gray-500">أضف أفراد عائلتك للحجز العائلي / Ajoutez des membres pour les réservations familiales</p>
                        </div>
                        <Link href={route('patient.family.index')} className="btn-primary !py-2 !px-4 !text-xs flex-shrink-0">
                            {lang === 'ar' ? 'إدارة' : 'Gérer'}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 mb-8">
                        <div className="stat-card">
                            <div className="stat-icon bg-primary-100 text-primary-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">{upcomingAppointments.length}</p>
                                <p className="text-xs text-gray-500">مواعيد قادمة</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon bg-secondary-100 text-secondary-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">
                                    {upcomingAppointments.filter(a => a.status === 'confirmed').length}
                                </p>
                                <p className="text-xs text-gray-500">مؤكدة</p>
                            </div>
                        </div>
                        <div className="stat-card col-span-2 sm:col-span-1">
                            <div className="stat-icon bg-amber-100 text-amber-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-900">{pastAppointments.length}</p>
                                <p className="text-xs text-gray-500">زيارات سابقة</p>
                            </div>
                        </div>
                    </div>

                    {/* Appointments */}
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                        {/* Upcoming */}
                        <div>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900">المواعيد القادمة</h3>
                                <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                                    {upcomingAppointments.length}
                                </span>
                            </div>

                            {upcomingAppointments.length === 0 ? (
                                <div className="card py-12 text-center">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                                        <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                        </svg>
                                    </div>
                                    <p className="mt-3 text-sm font-semibold text-gray-600">لا توجد مواعيد قادمة</p>
                                    <Link
                                        href={route('patient.appointments.create')}
                                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition"
                                    >
                                        احجز موعدك الآن
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {upcomingAppointments.map(apt => <AppointmentCard key={apt.id} appointment={apt} />)}
                                </div>
                            )}
                        </div>

                        {/* Past */}
                        <div>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900">الزيارات السابقة</h3>
                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                                    {pastAppointments.length}
                                </span>
                            </div>

                            {pastAppointments.length === 0 ? (
                                <div className="card py-12 text-center">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                                        <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <p className="mt-3 text-sm font-semibold text-gray-600">لا توجد زيارات سابقة</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {pastAppointments.slice(0, 5).map(apt => <AppointmentCard key={apt.id} appointment={apt} />)}
                                    {pastAppointments.length > 5 && (
                                        <Link href={route('patient.appointments')} className="block text-center text-sm font-semibold text-primary-600 hover:text-primary-700 mt-2 transition">
                                            عرض كل الزيارات ({pastAppointments.length})
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
