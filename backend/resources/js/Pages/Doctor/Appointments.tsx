import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface Appointment {
    id: number;
    patient_name: string;
    patient_phone?: string;
    date: string;
    time: string;
    end_time: string;
    type: string;
    status: string;
    booking_batch_id?: string;
    is_family_booking: boolean;
}

interface PaginatedData<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    [key: string]: unknown;
}

interface DoctorAppointmentsProps {
    appointments: PaginatedData<Appointment>;
}

const statusConfig: Record<string, { label: string; labelFr: string; className: string; dot: string }> = {
    pending:   { label: 'معلق',  labelFr: 'En attente', className: 'badge-pending',   dot: 'bg-amber-400' },
    confirmed: { label: 'مؤكد', labelFr: 'Confirmé',   className: 'badge-confirmed', dot: 'bg-emerald-400' },
    cancelled: { label: 'ملغي', labelFr: 'Annulé',     className: 'badge-cancelled', dot: 'bg-red-400' },
};

const statusFilters = [
    { value: '', label: 'الجميع', labelFr: 'Tous' },
    { value: 'pending', label: 'معلق', labelFr: 'En attente' },
    { value: 'confirmed', label: 'مؤكد', labelFr: 'Confirmé' },
    { value: 'cancelled', label: 'ملغي', labelFr: 'Annulé' },
];

export default function Appointments({ appointments }: DoctorAppointmentsProps) {
    const [filter, setFilter] = useState(() => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('status') || '';
    });

    const items = appointments?.data ?? [];

    // Group by booking_batch_id for family appointments
    const grouped: { batchId: string; appointments: Appointment[] }[] = [];
    const singles: Appointment[] = [];
    const seen = new Set<string>();

    items.forEach(apt => {
        if (apt.is_family_booking && apt.booking_batch_id) {
            if (!seen.has(apt.booking_batch_id)) {
                seen.add(apt.booking_batch_id);
                const batch = items.filter(a => a.booking_batch_id === apt.booking_batch_id);
                grouped.push({ batchId: apt.booking_batch_id, appointments: batch });
            }
        } else {
            singles.push(apt);
        }
    });

    const confirmAppointment = (id: number) => {
        if (confirm('هل أنت متأكد من تأكيد هذا الموعد؟')) {
            router.patch(route('doctor.appointments.status', id), { status: 'confirmed' }, { preserveScroll: true });
        }
    };

    const cancelAppointment = (id: number) => {
        const reason = prompt('سبب الإلغاء (اختياري):');
        if (reason !== null) {
            router.patch(route('doctor.appointments.status', id), { status: 'cancelled', cancellation_reason: reason || '' }, { preserveScroll: true });
        }
    };

    const renderAptCard = (apt: Appointment, showBatchBadge = false) => {
        const st = statusConfig[apt.status] ?? { label: apt.status, labelFr: apt.status, className: 'badge-pending', dot: 'bg-gray-400' };
        return (
            <div key={apt.id} className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-primary-200 hover:shadow-md gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white text-xl font-extrabold shadow">
                        {apt.patient_name.charAt(0)}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center flex-wrap justify-between sm:justify-start gap-2 mb-1">
                            <p className="font-bold text-gray-900 text-lg leading-tight">{apt.patient_name}</p>
                            {showBatchBadge && (
                                <span className="rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-bold text-secondary-700">
                                    👨‍👩‍👧 عائلة
                                </span>
                            )}
                            <span className={`sm:hidden ${st.className}`}>
                                <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                {st.label}
                            </span>
                        </div>
                        <p className="text-sm font-medium text-gray-600 mb-1">{apt.type}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1 font-mono">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                </svg>
                                {apt.date}
                            </span>
                            <span className="flex items-center gap-1 font-mono font-bold text-primary-700">
                                <svg className="h-4 w-4 text-primary-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {apt.time} - {apt.end_time}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4 mt-2 sm:mt-0 border-t sm:border-0 border-gray-100 pt-4 sm:pt-0">
                    <span className={`hidden sm:inline-flex ${st.className}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {st.label}
                    </span>

                    <div className="flex items-center gap-2">
                        {apt.status === 'pending' && (
                            <>
                                <button
                                    onClick={() => confirmAppointment(apt.id)}
                                    className="rounded-lg bg-emerald-50 text-emerald-700 px-4 py-2 text-xs font-bold transition hover:bg-emerald-100 border border-emerald-200"
                                >
                                    تأكيد ✅
                                </button>
                                <button
                                    onClick={() => cancelAppointment(apt.id)}
                                    className="rounded-lg bg-red-50 text-red-700 px-4 py-2 text-xs font-bold transition hover:bg-red-100 border border-red-200"
                                >
                                    إلغاء ❌
                                </button>
                            </>
                        )}
                        {apt.status === 'confirmed' && (
                            <button
                                onClick={() => cancelAppointment(apt.id)}
                                className="rounded-lg bg-red-50 text-red-700 px-4 py-2 text-xs font-bold transition hover:bg-red-100 border border-red-200 opacity-0 group-hover:opacity-100 focus:opacity-100 sm:translate-x-4 sm:group-hover:translate-x-0"
                            >
                                إلغاء الموعد
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const renderFamilyGroup = (group: { batchId: string; appointments: Appointment[] }) => (
        <div key={group.batchId} className="rounded-2xl border-2 border-secondary-200 bg-secondary-50/30 p-4 space-y-3">
            <div className="flex items-center gap-2 mb-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-200">
                    <span className="text-sm">👨‍👩‍👧</span>
                </div>
                <div>
                    <p className="text-sm font-extrabold text-secondary-800">حجز عائلي / Réservation familiale</p>
                    <p className="text-xs text-secondary-600">{group.appointments.length} موعد متتالي</p>
                </div>
            </div>
            {group.appointments.map(apt => renderAptCard(apt, false))}
        </div>
    );

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100">
                        <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900">إدارة المواعيد</h2>
                        <p className="text-sm text-gray-500">Gestion des rendez-vous</p>
                    </div>
                </div>
            }
        >
            <Head title="إدارة المواعيد" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* ── Filters ── */}
                    <div className="mb-6 flex flex-wrap items-center gap-2">
                        {statusFilters.map(f => (
                            <button
                                key={f.value}
                                onClick={() => {
                                    setFilter(f.value);
                                    router.get(
                                        route('doctor.appointments'),
                                        f.value ? { status: f.value } : {},
                                        { preserveScroll: true, preserveState: true }
                                    );
                                }}
                                className={`rounded-xl px-4 py-2 text-sm font-bold transition-all duration-200 shadow-sm ${
                                    filter === f.value
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
                                }`}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    {/* ── List ── */}
                    <div className="card">
                        {items.length === 0 ? (
                            <div className="py-16 text-center">
                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
                                    <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                                    </svg>
                                </div>
                                <p className="mt-4 text-lg font-semibold text-gray-600">لا توجد مواعيد</p>
                                <p className="mt-1 text-sm text-gray-400">Aucun rendez-vous trouvé</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* Family groups */}
                                {grouped.map(group => renderFamilyGroup(group))}

                                {/* Single appointments */}
                                {singles.map(apt => renderAptCard(apt, true))}

                                {/* Show all if no grouping needed */}
                                {grouped.length === 0 && singles.length === 0 && items.map(apt => renderAptCard(apt, apt.is_family_booking))}
                            </div>
                        )}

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
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
