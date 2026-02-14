import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmationModal({ open, title, message, onConfirm, onCancel }) {
    const { t } = useTranslation();

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4"
            onClick={onCancel}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

            {/* Modal */}
            <div className="relative bg-white rounded-3xl w-full max-w-[400px] overflow-hidden
                      shadow-2xl animate-[slideUp_0.3s_ease-out]"
                onClick={(e) => e.stopPropagation()}>
                <div className="p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                        <AlertTriangle size={28} className="text-amber-500" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
                        {title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {message}
                    </p>
                </div>

                <div className="flex border-t border-black/5">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-4 text-sm font-semibold text-[var(--color-text-secondary)]
                       hover:bg-gray-50 transition-colors min-h-[52px] cursor-pointer"
                    >
                        {t('admin.cancel')}
                    </button>
                    <div className="w-px bg-black/5" />
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-4 text-sm font-bold text-[var(--color-primary)]
                       hover:bg-green-50 transition-colors min-h-[52px] cursor-pointer"
                    >
                        {t('admin.confirm')}
                    </button>
                </div>
            </div>
        </div>
    );
}
