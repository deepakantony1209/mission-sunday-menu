import { useTranslation } from 'react-i18next';
import { getCategoryEmoji } from '../hooks/useMenu';

const CATEGORIES = ['all', 'starters', 'main_course', 'desserts', 'beverages', 'juice'];

export default function CategoryFilter({ selected, onSelect }) {
    const { t } = useTranslation();

    return (
        <div className="sticky top-[76px] z-30 bg-[var(--color-bg)]/90 backdrop-blur-md py-3 px-5">
            <div className="max-w-[600px] mx-auto">
                <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1"
                    style={{ scrollSnapType: 'x mandatory' }}>
                    {CATEGORIES.map((cat) => {
                        const isActive = selected === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => onSelect(cat)}
                                style={{ scrollSnapAlign: 'start' }}
                                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold
                  whitespace-nowrap transition-all duration-200 min-h-[44px] shrink-0 cursor-pointer
                  ${isActive
                                        ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/30'
                                        : 'bg-transparent border border-[var(--color-text-secondary)]/40 text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                                    }`}
                            >
                                {cat !== 'all' && <span className="text-base">{getCategoryEmoji(cat)}</span>}
                                {t(`categories.${cat}`)}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
