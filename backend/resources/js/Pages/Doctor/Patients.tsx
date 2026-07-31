import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface Patient {
    id: number;
    name: string;
    email: string;
    phone: string;
    gender?: string;
    date_of_birth?: string;
    total_appointments: number;
    last_appointment?: {
        date: string;
        type: string;
        status: string;
    };
    created_at: string;
}

interface PaginatedPatients {
    data: Patient[];
    links: { url: string | null; label: string; active: boolean }[];
    total: number;
}

interface DoctorPatientsProps {
    patients: PaginatedPatients;
    search: string;
}

export default function DoctorPatients({ patients, search = '' }: DoctorPatientsProps) {
    const [searchVal, setSearchVal] = useState(search);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(route('doctor.patients'), { search: searchVal }, { preserveScroll: true, preserveState: true });
    };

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
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100">
                        <svg className="h-5 w-5 text-secondary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900">قائمة المرضى</h2>
                        <p className="text-sm text-gray-500">
                            Liste des patients — {patients.total} مريض
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="قائمة المرضى" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="mb-6">
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-4">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                className="form-input pe-12"
                                placeholder="بحث بالاسم أو الهاتف أو البريد / Rechercher..."
                                value={searchVal}
                                onChange={e => setSearchVal(e.target.value)}
                            />
                        </div>
                    </form>

                    {/* Patients Grid */}
                    {patients.data.length === 0 ? (
                        <div className="card py-20 text-center">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
                                <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
                                </svg>
                            </div>
                            <p className="mt-4 text-lg font-semibold text-gray-600">
                                {search ? 'لا توجد نتائج للبحث' : 'لا يوجد مرضى بعد'}
                            </p>
                            <p className="mt-1 text-sm text-gray-400">
                                {search ? 'Aucun résultat trouvé' : 'Aucun patient pour le moment'}
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {patients.data.map(patient => (
                                    <div key={patient.id} className="card-hover group">
                                        {/* Header */}
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white text-lg font-bold shadow-md">
                                                    {patient.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 leading-tight">{patient.name}</p>
                                                    <p className="text-xs text-gray-500 mt-0.5 truncate max-w-32">{patient.email}</p>
                                                </div>
                                            </div>
                                            <span className="rounded-full bg-primary-100 px-2 py-1 text-xs font-bold text-primary-700">
                                                {patient.total_appointments} زيارة
                                            </span>
                                        </div>

                                        {/* Info */}
                                        <div className="space-y-2 mb-4">
                                            {patient.phone && (
                                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                                    <svg className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                                    </svg>
                                                    <span dir="ltr">{patient.phone}</span>
                                                </div>
                                            )}
                                            {patient.date_of_birth && (
                                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                                    <svg className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-1.5-.75" />
                                                    </svg>
                                                    <span>{patient.date_of_birth}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <svg className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span>منذ {patient.created_at}</span>
                                            </div>
                                        </div>

                                        {/* Last Appointment */}
                                        {patient.last_appointment && (
                                            <div className="rounded-xl bg-gray-50 border border-gray-100 p-3 mb-4">
                                                <p className="text-xs font-semibold text-gray-500 mb-1">آخر زيارة / Dernière visite</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-gray-700">{patient.last_appointment.date} — {patient.last_appointment.type}</span>
                                                    <span className={statusColors[patient.last_appointment.status] ?? 'badge-pending'}>
                                                        {statusLabels[patient.last_appointment.status] ?? patient.last_appointment.status}
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <Link
                                            href={route('doctor.patient.show', patient.id)}
                                            className="block w-full rounded-xl border border-primary-200 bg-primary-50 py-2 text-center text-sm font-semibold text-primary-700 transition-all hover:bg-primary-600 hover:text-white hover:border-primary-600"
                                        >
                                            عرض الملف الكامل
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {patients.links && patients.links.length > 3 && (
                                <div className="mt-8 flex items-center justify-center gap-1">
                                    {patients.links.map((link, i) => (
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
        </AuthenticatedLayout>
    );
}
