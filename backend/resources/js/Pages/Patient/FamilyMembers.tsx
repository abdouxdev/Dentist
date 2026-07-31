import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

interface FamilyMember {
    id: number;
    full_name: string;
    first_name: string;
    last_name: string;
    date_of_birth?: string;
    relationship: string;
    has_account: boolean;
    is_primary: boolean;
    phone: string;
}

interface FamilyMembersProps {
    familyGroup: { id: number; name: string; primary_patient_id: number } | null;
    familyMembers: FamilyMember[];
    isPrimary: boolean;
}

export default function FamilyMembers({ familyGroup, familyMembers, isPrimary }: FamilyMembersProps) {
    const { props } = usePage();
    const locale = ((props as any).locale ?? 'ar') as 'ar' | 'fr';
    const lang = locale;

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        date_of_birth: '',
        relationship: 'child',
        phone: '',
    });
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const t = {
        ar: {
            title: 'أفراد العائلة',
            desc: 'إدارة أفراد عائلتك للحجز العائلي',
            empty: 'لا يوجد أفراد عائلة بعد',
            emptyDesc: 'أضف أفراد عائلتك لتتمكن من حجز مواعيد لهم',
            addMember: 'إضافة فرد جديد',
            name: 'الاسم',
            firstName: 'الاسم الأول',
            lastName: 'اسم العائلة',
            dateOfBirth: 'تاريخ الميلاد',
            relationship: 'صلة القرابة',
            child: 'ابن/ابنة',
            spouse: 'زوج/زوجة',
            other: 'آخر',
            phone: 'رقم الهاتف',
            cancel: 'إلغاء',
            save: 'إضافة',
            saving: 'جارٍ الإضافة...',
            primary: 'الحساب الرئيسي',
            noAccount: 'بدون حساب',
            maxReached: 'تم الوصول للحد الأقصى (4 أفراد)',
            hasFamily: 'العائلة: ',
        },
        fr: {
            title: 'Membres de la famille',
            desc: 'Gérez les membres de votre famille pour les réservations familiales',
            empty: 'Aucun membre de famille',
            emptyDesc: 'Ajoutez des membres de votre famille pour pouvoir réserver pour eux',
            addMember: 'Ajouter un membre',
            name: 'Nom',
            firstName: 'Prénom',
            lastName: 'Nom de famille',
            dateOfBirth: 'Date de naissance',
            relationship: 'Relation',
            child: 'Enfant',
            spouse: 'Conjoint(e)',
            other: 'Autre',
            phone: 'Téléphone',
            cancel: 'Annuler',
            save: 'Ajouter',
            saving: 'Ajout en cours...',
            primary: 'Compte principal',
            noAccount: 'Sans compte',
            maxReached: 'Maximum atteint (4 membres)',
            hasFamily: 'Famille: ',
        },
    };
    const txt = t[lang];

    const addMember: FormEventHandler = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});
        router.post(route('patient.family.store'), formData, {
            onSuccess: () => {
                setShowForm(false);
                setFormData({ first_name: '', last_name: '', date_of_birth: '', relationship: 'child', phone: '' });
            },
            onError: (errs) => setErrors(errs as Record<string, string>),
            onFinish: () => setProcessing(false),
        });
    };

    const removeMember = (id: number, name: string) => {
        if (!confirm(lang === 'ar' ? `هل أنت متأكد من إزالة ${name}؟` : `Êtes-vous sûr de vouloir supprimer ${name} ?`)) return;
        router.delete(route('patient.family.destroy', id), { preserveScroll: true });
    };

    const relLabels: Record<string, string> = {
        child: txt.child,
        spouse: txt.spouse,
        other: txt.other,
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100">
                            <svg className="h-5 w-5 text-secondary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold text-gray-900">{txt.title}</h2>
                            <p className="text-sm text-gray-500">{txt.desc}</p>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title={txt.title} />

            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    {familyGroup && (
                        <div className="mb-6 rounded-2xl bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-100 p-4">
                            <p className="text-sm font-semibold text-primary-700">
                                {txt.hasFamily} {familyGroup.name}
                            </p>
                        </div>
                    )}

                    {familyMembers.length === 0 && !familyGroup ? (
                        <div className="card py-20 text-center">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
                                <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                </svg>
                            </div>
                            <p className="mt-4 text-lg font-semibold text-gray-600">{txt.empty}</p>
                            <p className="mt-1 text-sm text-gray-400">{txt.emptyDesc}</p>
                            <button
                                onClick={() => setShowForm(true)}
                                className="mt-6 btn-primary"
                            >
                                {txt.addMember}
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {familyMembers.map(member => (
                                <div key={member.id} className="card-hover flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`flex h-14 w-14 items-center justify-center rounded-xl text-white text-xl font-extrabold shadow-md ${member.is_primary ? 'bg-gradient-to-br from-primary-500 to-primary-700' : 'bg-gradient-to-br from-secondary-500 to-secondary-700'}`}>
                                            {member.full_name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="font-bold text-gray-900 text-lg">{member.full_name}</p>
                                                {member.is_primary && (
                                                    <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs font-semibold text-primary-700">{txt.primary}</span>
                                                )}
                                                {!member.has_account && !member.is_primary && (
                                                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600">{txt.noAccount}</span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-3 mt-1">
                                                {member.relationship && (
                                                    <span className="text-xs font-medium text-gray-500">{relLabels[member.relationship] ?? member.relationship}</span>
                                                )}
                                                {member.date_of_birth && (
                                                    <span className="text-xs text-gray-400">{member.date_of_birth}</span>
                                                )}
                                                {member.phone && (
                                                    <span className="text-xs text-gray-400" dir="ltr">{member.phone}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {isPrimary && !member.is_primary && (
                                        <button
                                            onClick={() => removeMember(member.id, member.full_name)}
                                            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                                        >
                                            {lang === 'ar' ? 'إزالة' : 'Retirer'}
                                        </button>
                                    )}
                                </div>
                            ))}

                            {/* Add Member Button */}
                            {isPrimary && familyMembers.length < 4 && (
                                <button
                                    onClick={() => setShowForm(true)}
                                    className="card-hover flex w-full items-center justify-center gap-3 py-6 text-primary-600 hover:text-primary-700"
                                >
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    <span className="font-bold">{txt.addMember}</span>
                                </button>
                            )}
                            {familyMembers.length >= 4 && (
                                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-center">
                                    <p className="text-sm font-semibold text-amber-700">{txt.maxReached}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Add Member Form Modal */}
                    {showForm && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
                            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
                                <h3 className="text-lg font-extrabold text-gray-900 mb-1">{txt.addMember}</h3>
                                <p className="text-sm text-gray-500 mb-6">
                                    {lang === 'ar' ? 'أدخل معلومات فرد العائلة الجديد' : 'Entrez les informations du nouveau membre'}
                                </p>
                                <form onSubmit={addMember} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="form-label">{txt.firstName}</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                value={formData.first_name}
                                                onChange={e => setFormData(prev => ({ ...prev, first_name: e.target.value }))}
                                                required
                                            />
                                            {errors.first_name && <p className="mt-1 text-xs text-red-600">{errors.first_name}</p>}
                                        </div>
                                        <div>
                                            <label className="form-label">{txt.lastName}</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                value={formData.last_name}
                                                onChange={e => setFormData(prev => ({ ...prev, last_name: e.target.value }))}
                                                required
                                            />
                                            {errors.last_name && <p className="mt-1 text-xs text-red-600">{errors.last_name}</p>}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="form-label">{txt.dateOfBirth}</label>
                                        <input
                                            type="date"
                                            className="form-input"
                                            value={formData.date_of_birth}
                                            onChange={e => setFormData(prev => ({ ...prev, date_of_birth: e.target.value }))}
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">{txt.relationship}</label>
                                        <select
                                            className="form-select"
                                            value={formData.relationship}
                                            onChange={e => setFormData(prev => ({ ...prev, relationship: e.target.value }))}
                                        >
                                            <option value="child">{txt.child}</option>
                                            <option value="spouse">{txt.spouse}</option>
                                            <option value="other">{txt.other}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="form-label">{txt.phone} <span className="text-gray-400 font-normal">({lang === 'ar' ? 'اختياري' : 'optionnel'})</span></label>
                                        <input
                                            type="tel"
                                            className="form-input"
                                            dir="ltr"
                                            value={formData.phone}
                                            onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                        />
                                    </div>
                                    {errors.error && (
                                        <div className="rounded-xl bg-red-50 border border-red-200 p-3">
                                            <p className="text-xs font-semibold text-red-700">{errors.error}</p>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setShowForm(false)}
                                            className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                        >
                                            {txt.cancel}
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="btn-primary flex-1"
                                        >
                                            {processing ? txt.saving : txt.save}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
