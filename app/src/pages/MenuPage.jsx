import { useState, useMemo } from 'react';
import Header from '../components/Header';
import CategoryFilter from '../components/CategoryFilter';
import MenuGrid from '../components/MenuGrid';
import SkeletonLoader from '../components/SkeletonLoader';
import OfflineToast from '../components/OfflineToast';
import { useMenu } from '../hooks/useMenu';

export default function MenuPage() {
    const { items, loading, isOffline } = useMenu();
    const [selectedCategory, setSelectedCategory] = useState('all');

    const filteredItems = useMemo(() => {
        if (selectedCategory === 'all') return items;
        return items.filter((item) => item.category === selectedCategory);
    }, [items, selectedCategory]);

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Header />
            <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

            {loading ? (
                <SkeletonLoader />
            ) : (
                <MenuGrid items={filteredItems} />
            )}

            <OfflineToast visible={isOffline} />
        </div>
    );
}
