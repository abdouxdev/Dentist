import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    const { props } = usePage();
    const initialLocale = ((props as any).locale ?? 'ar') as 'ar' | 'fr';
    const [lang, setLang] = useState<'ar' | 'fr'>(initialLocale);
    const isRtl = lang === 'ar';

    const switchLang = (newLang: 'ar' | 'fr') => {
        setLang(newLang);
        document.cookie = `locale=${newLang};path=/;max-age=31536000`;
    };

    return (
        <div
            className="flex min-h-screen flex-col items-center pt-6 sm:justify-center sm:pt-0"
            dir={isRtl ? 'rtl' : 'ltr'}
            style={{ fontFamily: "'Cairo', 'Poppins', sans-serif" }}
        >
            {/* Language Switcher */}
            <div className="mb-4 flex items-center rounded-full border border-gray-200 bg-white p-0.5 shadow-sm">
                <button
                    onClick={() => switchLang('ar')}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                        lang === 'ar' ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'
                    }`}
                >AR</button>
                <button
                    onClick={() => switchLang('fr')}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                        lang === 'fr' ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'
                    }`}
                >FR</button>
            </div>

            <div>
                <Link href="/">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg">
                        <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    </div>
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-2xl dark:bg-gray-800">
                {children}
            </div>
        </div>
    );
}
