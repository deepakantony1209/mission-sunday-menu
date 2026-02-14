import { useState, useEffect } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';

// Category emoji mapping
const CATEGORY_EMOJIS = {
    starters: '🍗',
    main_course: '🍛',
    desserts: '🍰',
    beverages: '☕',
    juice: '🥤',
};

export function getCategoryEmoji(category) {
    return CATEGORY_EMOJIS[category] || '🍽️';
}

export function useMenu() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isOffline, setIsOffline] = useState(!navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        const q = query(
            collection(db, 'mission_menu'),
            orderBy('display_order', 'asc')
        );

        const unsubscribe = onSnapshot(
            q,
            { includeMetadataChanges: true },
            (snapshot) => {
                const menuItems = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setItems(menuItems);
                setLoading(false);
                setError(null);
            },
            (err) => {
                console.error('Firestore error:', err);
                setError(err.message);
                setLoading(false);
            }
        );

        return () => {
            unsubscribe();
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return { items, loading, error, isOffline };
}
