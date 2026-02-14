import { useTranslation } from 'react-i18next';
import { WifiOff } from 'lucide-react';

export default function OfflineToast({ visible }) {
    if (!visible) return null;

    return (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 toast-enter">
            <div className="flex items-center gap-2 bg-[var(--color-text-primary)] text-white
                      px-5 py-3 rounded-2xl shadow-2xl text-sm font-medium">
                <WifiOff size={16} />
                <span>{useTranslation().t('offline')}</span>
            </div>
        </div>
    );
}
