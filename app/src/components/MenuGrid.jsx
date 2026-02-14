import FoodCard from './FoodCard';
import { useTranslation } from 'react-i18next';
import { UtensilsCrossed } from 'lucide-react';

export default function MenuGrid({ items }) {
    const { t } = useTranslation();

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-5 fade-in">
                <div className="w-24 h-24 rounded-full bg-[var(--color-surface)] flex items-center justify-center
                        shadow-inner mb-5">
                    <UtensilsCrossed size={40} className="text-[var(--color-text-secondary)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1">{t('noItems')}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] text-center">{t('noItemsDesc')}</p>
            </div>
        );
    }

    return (
        <div className="max-w-[600px] mx-auto px-5 pb-28 pt-2">
            <div className="grid grid-cols-2 gap-4
                      max-[360px]:grid-cols-1">
                {items.map((item) => (
                    <FoodCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
}
