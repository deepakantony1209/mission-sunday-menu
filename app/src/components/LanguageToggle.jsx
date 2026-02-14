import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

export default function LanguageToggle() {
    const { i18n } = useTranslation();
    const isEnglish = i18n.language === 'en';

    const toggle = () => {
        i18n.changeLanguage(isEnglish ? 'ta' : 'en');
    };

    return (
        <button
            onClick={toggle}
            className="flex items-center gap-2 px-4 py-2 rounded-full 
                 bg-white/80 backdrop-blur-sm border border-[var(--color-text-secondary)]/30
                 shadow-sm hover:shadow-md transition-all duration-200
                 text-[var(--color-text-primary)] text-sm font-semibold
                 active:scale-95 min-h-[44px] min-w-[44px] cursor-pointer"
            aria-label="Toggle language"
        >
            <Languages size={18} strokeWidth={2.5} />
            <span>{isEnglish ? 'தமிழ்' : 'EN'}</span>
        </button>
    );
}
