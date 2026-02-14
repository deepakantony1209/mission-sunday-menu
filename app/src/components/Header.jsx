import { useTranslation } from 'react-i18next';
import LanguageToggle from './LanguageToggle';
import { Church } from 'lucide-react';

export default function Header() {
    const { t } = useTranslation();

    return (
        <header className="sticky top-0 z-40 bg-[var(--color-bg)]/90 backdrop-blur-md pt-4 pb-3 px-5">
            <div className="max-w-[600px] mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]
                          flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/20 shrink-0">
                        <Church size={20} className="text-white" strokeWidth={2.5} />
                    </div>
                    <div className="min-w-0">
                        <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight truncate">
                            {t('appTitle')}
                        </h1>
                        <p className="text-xs text-[var(--color-text-secondary)] truncate mt-0.5">
                            {t('churchName')}
                        </p>
                    </div>
                </div>
                <LanguageToggle />
            </div>
        </header>
    );
}
