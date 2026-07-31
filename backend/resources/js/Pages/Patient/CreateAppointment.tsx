import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useEffect, useState } from 'react';
import axios from 'axios';

interface Doctor {
    id: number;
    name: string;
}

interface FamilyMember {
    id: number;
    full_name: string;
    first_name: string;
    last_name: string;
    relationship: string;
    date_of_birth?: string;
}

interface CreateAppointmentProps {
    doctors: Doctor[];
    familyMembers: FamilyMember[];
    hasFamilyGroup: boolean;
}

const appointmentTypes = [
    { value: 'فحص شامل', icon: '🔍', label: 'فحص شامل', labelFr: 'Examen complet' },
    { value: 'حشو أسنان', icon: '🦷', label: 'حشو أسنان', labelFr: 'Obturation' },
    { value: 'تقويم', icon: '😁', label: 'تقويم', labelFr: 'Orthodontie' },
    { value: 'زراعة', icon: '⚙️', label: 'زراعة', labelFr: 'Implant' },
    { value: 'تبييض', icon: '✨', label: 'تبييض', labelFr: 'Blanchiment' },
    { value: 'تنظيف', icon: '🪥', label: 'تنظيف', labelFr: 'Détartrage' },
    { value: 'خلع', icon: '🩺', label: 'خلع', labelFr: 'Extraction' },
    { value: 'تركيبات', icon: '👑', label: 'تركيبات', labelFr: 'Prothèses' },
];

interface ConsecutiveWindow {
    start: string;
    end: string;
    slots: { start: string; end: string }[];
}

export default function CreateAppointment({ doctors, familyMembers, hasFamilyGroup }: CreateAppointmentProps) {
    const { props } = usePage();
    const locale = ((props as any).locale ?? 'ar') as 'ar' | 'fr';
    const lang = locale;

    const [bookingMode, setBookingMode] = useState<'single' | 'family'>('single');
    const [selectedMembers, setSelectedMembers] = useState<number[]>([]);
    const [consecutiveWindows, setConsecutiveWindows] = useState<ConsecutiveWindow[]>([]);
    const [checkingSlots, setCheckingSlots] = useState(false);
    const [familyBookingError, setFamilyBookingError] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        type: '',
        notes: '',
    });

    const familyForm = useForm({
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        patient_ids: [] as number[],
        type: '',
        notes: '',
    });

    const today = new Date().toISOString().split('T')[0];

    const submitSingle: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('patient.appointments.store'), {
            onSuccess: () => reset(),
        });
    };

    const submitFamily: FormEventHandler = (e) => {
        e.preventDefault();
        setFamilyBookingError(null);
        router.post(route('patient.appointments.family-store'), {
            doctor_id: familyForm.data.doctor_id,
            appointment_date: familyForm.data.appointment_date,
            appointment_time: familyForm.data.appointment_time,
            patient_ids: familyForm.data.patient_ids,
            type: familyForm.data.type,
            notes: familyForm.data.notes,
        }, {
            preserveScroll: true,
            onError: (errs) => {
                const err = errs as Record<string, string>;
                if (err.family_booking) setFamilyBookingError(err.family_booking);
            },
        });
    };

    const toggleMember = (id: number) => {
        setSelectedMembers(prev => {
            const next = prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id];
            if (next.length <= 4) {
                familyForm.setData('patient_ids', next);
            }
            return next.length <= 4 ? next : prev;
        });
    };

    useEffect(() => {
        if (bookingMode === 'family' && familyForm.data.doctor_id && familyForm.data.appointment_date && familyForm.data.patient_ids.length > 0) {
            setCheckingSlots(true);
            axios.get(route('patient.appointments.consecutive-slots'), {
                params: {
                    doctor_id: familyForm.data.doctor_id,
                    date: familyForm.data.appointment_date,
                    patient_ids: familyForm.data.patient_ids,
                },
            }).then(res => {
                setConsecutiveWindows(res.data.windows || []);
            }).catch(() => {
                setConsecutiveWindows([]);
            }).finally(() => setCheckingSlots(false));
        } else {
            setConsecutiveWindows([]);
        }
    }, [familyForm.data.doctor_id, familyForm.data.appointment_date, familyForm.data.patient_ids, bookingMode]);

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
                        <h2 className="text-xl font-extrabold text-gray-900">
                            {lang === 'ar' ? 'حجز موعد جديد' : 'Nouveau rendez-vous'}
                        </h2>
                        <p className="text-sm text-gray-500">{lang === 'ar' ? 'Prendre un nouveau rendez-vous' : 'Prendre un nouveau rendez-vous'}</p>
                    </div>
                </div>
            }
        >
            <Head title={lang === 'ar' ? 'حجز موعد جديد' : 'Nouveau rendez-vous'} />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">

                    {/* Booking Mode Selection */}
                    {hasFamilyGroup && (
                        <div className="mb-6">
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setBookingMode('single')}
                                    className={`rounded-2xl border-2 p-5 text-right transition-all duration-200 ${
                                        bookingMode === 'single'
                                            ? 'border-primary-600 bg-primary-50 shadow-sm'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <span className="text-2xl">👤</span>
                                    <p className={`mt-2 text-sm font-bold ${bookingMode === 'single' ? 'text-primary-700' : 'text-gray-700'}`}>
                                        {lang === 'ar' ? 'حجز لنفسي فقط' : 'Pour moi seulement'}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {lang === 'ar' ? 'موعد فردي' : 'Rendez-vous individuel'}
                                    </p>
                                </button>
                                <button
                                    onClick={() => setBookingMode('family')}
                                    className={`rounded-2xl border-2 p-5 text-right transition-all duration-200 ${
                                        bookingMode === 'family'
                                            ? 'border-primary-600 bg-primary-50 shadow-sm'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <span className="text-2xl">👨‍👩‍👧</span>
                                    <p className={`mt-2 text-sm font-bold ${bookingMode === 'family' ? 'text-primary-700' : 'text-gray-700'}`}>
                                        {lang === 'ar' ? 'حجز عائلي' : 'Réservation familiale'}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {lang === 'ar' ? 'مواعيد متتالية للعائلة' : 'Rendez-vous consécutifs'}
                                    </p>
                                </button>
                            </div>
                        </div>
                    )}

                    {bookingMode === 'single' ? (
                        /* ═══ SINGLE APPOINTMENT FORM ═══ */
                        <form onSubmit={submitSingle} className="space-y-6">
                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">👩‍⚕️</span>
                                    {lang === 'ar' ? 'اختر الطبيبة' : 'Choisir le médecin'}
                                </h3>
                                <div className="grid gap-3">
                                    {doctors.length === 0 ? (
                                        <p className="text-sm text-gray-500 py-4 text-center">{lang === 'ar' ? 'لا يوجد أطباء متاحون حالياً' : 'Aucun médecin disponible'}</p>
                                    ) : (
                                        doctors.map(doctor => (
                                            <button
                                                key={doctor.id}
                                                type="button"
                                                onClick={() => setData('doctor_id', String(doctor.id))}
                                                className={`flex items-center gap-4 rounded-xl border-2 p-4 text-right transition-all duration-200 ${
                                                    data.doctor_id === String(doctor.id)
                                                        ? 'border-primary-600 bg-primary-50 shadow-sm'
                                                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                                                }`}
                                            >
                                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white text-lg font-bold ${
                                                    data.doctor_id === String(doctor.id) ? 'bg-primary-600' : 'bg-gray-400'
                                                }`}>
                                                    {doctor.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className={`font-semibold ${data.doctor_id === String(doctor.id) ? 'text-primary-800' : 'text-gray-900'}`}>
                                                        {doctor.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">{lang === 'ar' ? 'طبيبة أسنان — الحميز' : 'Dentiste — El Hamiz'}</p>
                                                </div>
                                                {data.doctor_id === String(doctor.id) && (
                                                    <div className="ms-auto">
                                                        <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </button>
                                        ))
                                    )}
                                </div>
                                {errors.doctor_id && <p className="mt-2 text-xs text-red-600">{errors.doctor_id}</p>}
                            </div>

                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">🩺</span>
                                    {lang === 'ar' ? 'نوع العلاج' : 'Type de soin'}
                                </h3>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {appointmentTypes.map(type => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() => setData('type', type.value)}
                                            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all duration-200 ${
                                                data.type === type.value
                                                    ? 'border-primary-600 bg-primary-50 shadow-sm'
                                                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                                            }`}
                                        >
                                            <span className="text-2xl">{type.icon}</span>
                                            <span className={`text-xs font-semibold text-center leading-tight ${data.type === type.value ? 'text-primary-700' : 'text-gray-700'}`}>
                                                {lang === 'ar' ? type.label : type.labelFr}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                                {errors.type && <p className="mt-2 text-xs text-red-600">{errors.type}</p>}
                            </div>

                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">📅</span>
                                    {lang === 'ar' ? 'اختر التاريخ' : 'Choisir la date'}
                                </h3>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={data.appointment_date}
                                    onChange={e => setData('appointment_date', e.target.value)}
                                    min={today}
                                    required
                                />
                                {errors.appointment_date && <p className="mt-2 text-xs text-red-600">{errors.appointment_date}</p>}
                            </div>

                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">🕐</span>
                                    {lang === 'ar' ? 'اختر الوقت' : 'Choisir l\'heure'}
                                </h3>
                                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                                    {['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30'].map(time => (
                                        <button
                                            key={time}
                                            type="button"
                                            onClick={() => setData('appointment_time', time)}
                                            className={`rounded-xl border-2 py-2 text-xs font-semibold transition-all duration-200 ${
                                                data.appointment_time === time
                                                    ? 'border-primary-600 bg-primary-600 text-white shadow'
                                                    : 'border-gray-200 text-gray-700 hover:border-primary-300 hover:bg-primary-50'
                                            }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                                {errors.appointment_time && <p className="mt-2 text-xs text-red-600">{errors.appointment_time}</p>}
                            </div>

                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">📝</span>
                                    {lang === 'ar' ? 'ملاحظات' : 'Notes'} <span className="text-sm font-normal text-gray-400">({lang === 'ar' ? 'اختياري' : 'optionnel'})</span>
                                </h3>
                                <textarea
                                    className="form-input resize-none"
                                    value={data.notes}
                                    onChange={e => setData('notes', e.target.value)}
                                    rows={3}
                                    placeholder={lang === 'ar' ? 'أي معلومات إضافية...' : 'Informations supplémentaires...'}
                                />
                            </div>

                            {(data.doctor_id && data.type && data.appointment_date && data.appointment_time) && (
                                <div className="rounded-2xl border border-primary-200 bg-primary-50 p-4">
                                    <h4 className="font-bold text-primary-800 mb-2">
                                        {lang === 'ar' ? '✅ ملخص الحجز' : '✅ Résumé du rendez-vous'}
                                    </h4>
                                    <div className="grid grid-cols-2 gap-2 text-sm text-primary-700">
                                        <span>👩‍⚕️ {doctors.find(d => String(d.id) === data.doctor_id)?.name}</span>
                                        <span>🩺 {data.type}</span>
                                        <span>📅 {data.appointment_date}</span>
                                        <span>🕐 {data.appointment_time}</span>
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={processing || !data.doctor_id || !data.type || !data.appointment_date || !data.appointment_time}
                                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? (
                                    <><svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>{lang === 'ar' ? 'جارٍ الحجز...' : 'Réservation...'}</>
                                ) : (
                                    <><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" /></svg>{lang === 'ar' ? 'تأكيد الحجز' : 'Confirmer'}</>
                                )}
                            </button>
                        </form>
                    ) : (
                        /* ═══ FAMILY BOOKING FORM ═══ */
                        <form onSubmit={submitFamily} className="space-y-6">
                            {/* Doctor Selection */}
                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">👩‍⚕️</span>
                                    {lang === 'ar' ? 'اختر الطبيبة' : 'Choisir le médecin'}
                                </h3>
                                <div className="grid gap-3">
                                    {doctors.map(doctor => (
                                        <button
                                            key={doctor.id}
                                            type="button"
                                            onClick={() => familyForm.setData('doctor_id', String(doctor.id))}
                                            className={`flex items-center gap-4 rounded-xl border-2 p-4 text-right transition-all duration-200 ${
                                                familyForm.data.doctor_id === String(doctor.id)
                                                    ? 'border-primary-600 bg-primary-50 shadow-sm'
                                                    : 'border-gray-200 bg-white hover:border-gray-300'
                                            }`}
                                        >
                                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white text-lg font-bold ${familyForm.data.doctor_id === String(doctor.id) ? 'bg-primary-600' : 'bg-gray-400'}`}>
                                                {doctor.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className={`font-semibold ${familyForm.data.doctor_id === String(doctor.id) ? 'text-primary-800' : 'text-gray-900'}`}>{doctor.name}</p>
                                                <p className="text-xs text-gray-500">{lang === 'ar' ? 'طبيبة أسنان — الحميز' : 'Dentiste — El Hamiz'}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Family Members Selection */}
                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">👨‍👩‍👧</span>
                                    {lang === 'ar' ? 'اختر أفراد العائلة' : 'Choisir les membres'}
                                    <span className="text-sm font-normal text-gray-400 me-1">
                                        ({selectedMembers.length}/4)
                                    </span>
                                </h3>
                                <div className="space-y-2">
                                    {familyMembers.map(member => {
                                        const isSelected = selectedMembers.includes(member.id);
                                        const isDisabled = !isSelected && selectedMembers.length >= 4;
                                        return (
                                            <button
                                                key={member.id}
                                                type="button"
                                                disabled={isDisabled}
                                                onClick={() => toggleMember(member.id)}
                                                className={`w-full flex items-center gap-4 rounded-xl border-2 p-4 text-right transition-all duration-200 ${
                                                    isSelected
                                                        ? 'border-primary-600 bg-primary-50 shadow-sm'
                                                        : isDisabled
                                                        ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                                                        : 'border-gray-200 bg-white hover:border-gray-300'
                                                }`}
                                            >
                                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white font-bold ${
                                                    isSelected ? 'bg-primary-600' : 'bg-gray-400'
                                                }`}>
                                                    {member.full_name.charAt(0)}
                                                </div>
                                                <div className="flex-1 text-right">
                                                    <p className={`font-semibold ${isSelected ? 'text-primary-800' : 'text-gray-700'}`}>
                                                        {member.full_name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {member.relationship === 'child' ? (lang === 'ar' ? 'ابن/ابنة' : 'Enfant')
                                                            : member.relationship === 'spouse' ? (lang === 'ar' ? 'زوج/زوجة' : 'Conjoint(e)')
                                                            : (lang === 'ar' ? 'آخر' : 'Autre')}
                                                        {member.date_of_birth && ` · ${member.date_of_birth}`}
                                                    </p>
                                                </div>
                                                {isSelected && (
                                                    <svg className="h-5 w-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                    </svg>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                                {selectedMembers.length >= 4 && (
                                    <p className="mt-2 text-xs text-amber-600 font-semibold">
                                        {lang === 'ar' ? '⚠️ الحد الأقصى 4 أفراد في الحجز الواحد' : '⚠️ Maximum 4 personnes par réservation'}
                                    </p>
                                )}
                            </div>

                            {/* Appointment Type */}
                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">🩺</span>
                                    {lang === 'ar' ? 'نوع العلاج' : 'Type de soin'}
                                </h3>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {appointmentTypes.map(type => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() => familyForm.setData('type', type.value)}
                                            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all ${
                                                familyForm.data.type === type.value
                                                    ? 'border-primary-600 bg-primary-50 shadow-sm'
                                                    : 'border-gray-200 bg-white hover:border-gray-300'
                                            }`}
                                        >
                                            <span className="text-2xl">{type.icon}</span>
                                            <span className={`text-xs font-semibold text-center ${familyForm.data.type === type.value ? 'text-primary-700' : 'text-gray-700'}`}>
                                                {lang === 'ar' ? type.label : type.labelFr}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Date */}
                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">📅</span>
                                    {lang === 'ar' ? 'اختر التاريخ' : 'Choisir la date'}
                                </h3>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={familyForm.data.appointment_date}
                                    onChange={e => familyForm.setData('appointment_date', e.target.value)}
                                    min={today}
                                    required
                                />
                            </div>

                            {/* Consecutive Slots Display */}
                            {familyForm.data.doctor_id && familyForm.data.appointment_date && familyForm.data.patient_ids.length > 0 && (
                                <div className="card">
                                    <h3 className="mb-4 text-base font-bold text-gray-900">
                                        <span className="me-2">🕐</span>
                                        {lang === 'ar' ? 'اختر وقت البداية' : 'Choisir l\'heure de début'}
                                        <span className="text-sm font-normal text-gray-400 me-1">
                                            ({lang === 'ar' ? 'مواعيد متتالية' : 'Créneaux consécutifs'} · {selectedMembers.length * 30} {lang === 'ar' ? 'دقيقة' : 'min'})
                                        </span>
                                    </h3>
                                    {checkingSlots ? (
                                        <div className="flex items-center justify-center py-8">
                                            <svg className="h-6 w-6 animate-spin text-primary-600" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            <span className="me-2 text-sm text-gray-500">{lang === 'ar' ? 'جارٍ البحث عن مواعيد متاحة...' : 'Recherche de créneaux...'}</span>
                                        </div>
                                    ) : consecutiveWindows.length === 0 ? (
                                        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-center">
                                            <p className="text-sm font-semibold text-amber-700">
                                                {lang === 'ar' ? 'لا توجد نوافذ زمنية متاحة لهذه المدة' : 'Aucun créneau disponible pour cette durée'}
                                            </p>
                                            <p className="text-xs text-amber-600 mt-1">
                                                {lang === 'ar' ? 'جرب تاريخاً آخر أو عدداً أقل من الأفراد' : 'Essayez une autre date ou réduisez le nombre de personnes'}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <p className="text-xs text-gray-500 mb-2">
                                                {lang === 'ar'
                                                    ? `✅ تم العثور على ${consecutiveWindows.length} نوافذ زمنية متاحة`
                                                    : `✅ ${consecutiveWindows.length} créneaux disponibles`}
                                            </p>
                                            {consecutiveWindows.map((window, i) => (
                                                <div key={i} className="rounded-xl border border-primary-100 bg-primary-50/50 p-4">
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <span className="text-xs font-semibold text-primary-700">
                                                            {window.start} - {window.end}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {window.slots.length} {lang === 'ar' ? 'موعد' : 'rdv'}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {window.slots.map((slot, si) => (
                                                            <button
                                                                key={si}
                                                                type="button"
                                                                onClick={() => familyForm.setData('appointment_time', slot.start)}
                                                                className={`rounded-lg border-2 px-3 py-1.5 text-xs font-semibold transition-all ${
                                                                    familyForm.data.appointment_time === slot.start
                                                                        ? 'border-primary-600 bg-primary-600 text-white shadow'
                                                                        : 'border-primary-200 bg-white text-primary-700 hover:border-primary-400'
                                                                }`}
                                                            >
                                                                {slot.start}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Notes */}
                            <div className="card">
                                <h3 className="mb-4 text-base font-bold text-gray-900">
                                    <span className="me-2">📝</span>
                                    {lang === 'ar' ? 'ملاحظات' : 'Notes'}
                                </h3>
                                <textarea
                                    className="form-input resize-none"
                                    value={familyForm.data.notes}
                                    onChange={e => familyForm.setData('notes', e.target.value)}
                                    rows={3}
                                    placeholder={lang === 'ar' ? 'أي معلومات إضافية...' : 'Informations supplémentaires...'}
                                />
                            </div>

                            {familyBookingError && (
                                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                                    <p className="text-sm font-semibold text-red-700">{familyBookingError}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={familyForm.processing || !familyForm.data.doctor_id || !familyForm.data.type || !familyForm.data.appointment_date || !familyForm.data.appointment_time || familyForm.data.patient_ids.length === 0}
                                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {familyForm.processing ? (
                                    <><svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>{lang === 'ar' ? 'جارٍ حجز المواعيد العائلية...' : 'Réservation familiale...'}</>
                                ) : (
                                    <><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5" /></svg>
                                    {lang === 'ar' ? `تأكيد الحجز العائلي (${selectedMembers.length} أفراد)` : `Confirmer (${selectedMembers.length} personnes)`}</>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
