import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

interface Appointment {
    id: number;
    doctor_name: string;
    date: string;
    time: string;
    type: string;
    status: string;
}

interface PaginatedData<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    [key: string]: unknown;
}

interface AppointmentsProps {
    appointments: PaginatedData<Appointment>;
}

const statusConfig: Record<string, { label: string; className: string; dot: string }> = {
    pending:   { label: 'معلق',  className: 'badge-pending',   dot: 'bg-amber-400' },
    confirmed: { label: 'مؤكد', className: 'badge-confirmed', dot: 'bg-emerald-400' },
    cancelled: { label: 'ملغي', className: 'badge-cancelled', dot: 'bg-red-400' },
};

export default function Appointments({ appointments }: AppointmentsProps) {
    const items = appointments?.data ?? [];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100">
                            <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold text-gray-900">مواعيدي</h2>
                            <p className="text-sm text-gray-500">Mes rendez-vous</p>
                        </div>
                    </div>
                    <Link href={route('patient.appointments.create')} className="btn-primary !py-2.5 !px-5 !text-sm">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        حجز موعد جديد
                    </Link>
                </div>
            }
        >
            <Head title="مواعيدي" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="card">
                        {items.length === 0 ? (
                            <div className="py-16 text-center">
                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
                                    <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                </div>
                                <p className="mt-4 text-lg font-semibold text-gray-600">لا توجد مواعيد حالياً</p>
                                <p className="mt-1 text-sm text-gray-400">Aucun rendez-vous pour le moment</p>
                                <Link
                                    href={route('patient.appointments.create')}
                                    className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition"
                                >
                                    احجز موعدك الآن ←
                                </Link>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-4">
                                    {items.map(apt => {
                                        const st = statusConfig[apt.status] ?? { label: apt.status, className: 'badge-pending', dot: 'bg-gray-400' };
                                        return (
                                            <div key={apt.id} className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-primary-200 hover:shadow-md">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 font-extrabold text-lg">
                                                        {apt.doctor_name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{apt.doctor_name}</p>
                                                        <p className="text-xs text-gray-500 mt-0.5">{apt.type}</p>
                                                        <div className="flex items-center gap-3 mt-1">
                                                            <span className="flex items-center gap-1 text-xs text-gray-500">
                                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" />
                                                                </svg>
                                                                {apt.date}
                                                            </span>
                                                            <span className="flex items-center gap-1 text-xs font-bold text-primary-600">
                                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                                {apt.time}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className={st.className}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                                    {st.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Pagination */}
                                {appointments.links && appointments.links.length > 3 && (
                                    <div className="mt-8 flex items-center justify-center gap-1 border-t border-gray-100 pt-6">
                                        {appointments.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                href={link.url ?? '#'}
                                                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                                                    link.active
                                                        ? 'bg-primary-600 text-white shadow'
                                                        : link.url
                                                        ? 'text-gray-600 hover:bg-gray-100'
                                                        : 'cursor-not-allowed text-gray-300'
                                                }`}
                                                preserveScroll
                                            >
                                                {link.label.includes('Previous') ? '→' : link.label.includes('Next') ? '←' : link.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
