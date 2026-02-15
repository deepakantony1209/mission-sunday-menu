import { useTranslation } from 'react-i18next';
import { getCategoryEmoji } from '../hooks/useMenu';
import { useState } from 'react';

export default function FoodCard({ item }) {
    const { t, i18n } = useTranslation();
    const name = i18n.language === 'ta' ? item.name_ta : item.name_en;
    const soldOut = !item.is_available;
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);

    const hasImage = item.image_url && !imgError;

    return (
        <div
            className={`relative bg-[var(--color-surface)] rounded-[32px] overflow-hidden
                   shadow-sm hover:shadow-xl transition-all duration-300 fade-in
                   flex flex-col
                   ${soldOut ? 'grayscale opacity-70' : 'hover:-translate-y-1 active:scale-[0.98]'}`}
        >
            {/* Image Container */}
            <div className="relative w-full aspect-square bg-gradient-to-br from-[var(--color-bg)] to-white
                      flex items-center justify-center overflow-hidden shrink-0">

                {hasImage ? (
                    <>
                        {/* Shimmer placeholder while loading */}
                        {!imgLoaded && (
                            <div className="absolute inset-0 skeleton" />
                        )}
                        <img
                            src={item.image_url}
                            alt={name}
                            loading="lazy"
                            onLoad={() => setImgLoaded(true)}
                            onError={() => setImgError(true)}
                            className={`w-full h-full object-cover transition-opacity duration-300
                         ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                        />
                    </>
                ) : (
                    /* Emoji fallback */
                    <span className="text-7xl drop-shadow-lg select-none" role="img" aria-label={name}>
                        {getCategoryEmoji(item.category)}
                    </span>
                )}

                {/* Sold Out Overlay */}
                {soldOut && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
                        <span className="bg-red-500 text-white px-5 py-2 rounded-full text-sm font-bold
                             shadow-lg -rotate-12 tracking-wide">
                            {t('soldOut')}
                        </span>
                    </div>
                )}
            </div>

            {/* Info Body */}
            <div className="p-4 flex flex-col flex-1 relative">
                <div className="flex-1">
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)] leading-tight
                        line-clamp-2 mb-1">
                        {name}
                    </h2>
                    <p className="text-xs text-[var(--color-text-secondary)] capitalize mb-3">
                        {t(`categories.${item.category}`)}
                    </p>
                </div>

                {/* Price Section - Big and Bold at bottom */}
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-[var(--color-bg)]">
                    <div className="text-2xl font-black text-[var(--color-primary)]">
                        ₹{item.price}
                    </div>
                </div>
            </div>
        </div>
    );
}
