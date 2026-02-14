import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { useMenu, getCategoryEmoji } from '../hooks/useMenu';
import { useNavigate } from 'react-router-dom';
import {
    collection, addDoc, updateDoc, deleteDoc, doc
} from 'firebase/firestore';
import { db } from '../firebase';
import ConfirmationModal from '../components/ConfirmationModal';
import {
    LogOut, Plus, Trash2, ToggleLeft, ToggleRight,
    ArrowLeft, Save, X
} from 'lucide-react';

const CATEGORIES = ['starters', 'main_course', 'desserts', 'beverages', 'juice'];

const EMPTY_FORM = {
    name_en: '',
    name_ta: '',
    category: 'starters',
    price: '',
    display_order: '',
};

export default function AdminDashboard() {
    const { t } = useTranslation();
    const { user, logout } = useAuth();
    const { items, loading } = useMenu();
    const navigate = useNavigate();

    const [showAddForm, setShowAddForm] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingPrice, setEditingPrice] = useState(null);
    const [tempPrice, setTempPrice] = useState('');

    // Confirmation modal state
    const [modal, setModal] = useState({ open: false, title: '', message: '', action: null });

    const openModal = (title, message, action) => {
        setModal({ open: true, title, message, action });
    };
    const closeModal = () => setModal({ open: false, title: '', message: '', action: null });
    const confirmAction = () => {
        if (modal.action) modal.action();
        closeModal();
    };

    // ---- CRUD Actions ----

    const handleToggleAvailability = (item) => {
        const newStatus = item.is_available ? t('soldOut') : t('available');
        openModal(
            t('admin.editItem'),
            t('admin.confirmToggle', { status: newStatus }),
            async () => {
                await updateDoc(doc(db, 'mission_menu', item.id), {
                    is_available: !item.is_available,
                });
            }
        );
    };

    const handleDeleteItem = (item) => {
        openModal(
            t('admin.deleteItem'),
            t('admin.confirmDelete', { name: item.name_en }),
            async () => {
                await deleteDoc(doc(db, 'mission_menu', item.id));
            }
        );
    };

    const handlePriceSave = (item) => {
        const newPrice = parseFloat(tempPrice);
        if (isNaN(newPrice) || newPrice <= 0) return;
        openModal(
            t('admin.editItem'),
            t('admin.confirmPrice', { name: item.name_en, price: newPrice }),
            async () => {
                await updateDoc(doc(db, 'mission_menu', item.id), { price: newPrice });
                setEditingPrice(null);
                setTempPrice('');
            }
        );
    };

    const handleAddItem = (e) => {
        e.preventDefault();
        const newItem = {
            name_en: form.name_en.trim(),
            name_ta: form.name_ta.trim(),
            category: form.category,
            price: parseFloat(form.price),
            display_order: parseInt(form.display_order) || 0,
            is_available: true,
        };
        openModal(
            t('admin.addItem'),
            `Add "${newItem.name_en}" (₹${newItem.price})?`,
            async () => {
                await addDoc(collection(db, 'mission_menu'), newItem);
                setForm(EMPTY_FORM);
                setShowAddForm(false);
            }
        );
    };

    const handleLogout = async () => {
        await logout();
        navigate('/admin');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
                <div className="skeleton w-32 h-6 rounded-lg" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--color-bg)] pb-28">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-[var(--color-bg)]/90 backdrop-blur-md py-4 px-5">
                <div className="max-w-[600px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate('/')}
                            className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm
                               hover:shadow-md transition-all cursor-pointer">
                            <ArrowLeft size={18} className="text-[var(--color-text-primary)]" />
                        </button>
                        <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                            {t('admin.dashboard')}
                        </h1>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-50 text-red-500
                       text-sm font-semibold hover:bg-red-100 transition-colors min-h-[44px] cursor-pointer"
                    >
                        <LogOut size={16} />
                        {t('admin.signOut')}
                    </button>
                </div>
            </div>

            <div className="max-w-[600px] mx-auto px-5">
                {/* Add Button */}
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]
                     text-white font-bold text-base shadow-lg shadow-[var(--color-primary)]/30
                     hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2
                     min-h-[52px] mb-4 cursor-pointer"
                >
                    {showAddForm ? <X size={18} /> : <Plus size={18} />}
                    {showAddForm ? t('admin.cancel') : t('admin.addItem')}
                </button>

                {/* Add Form */}
                {showAddForm && (
                    <form onSubmit={handleAddItem}
                        className="bg-white rounded-3xl p-5 shadow-sm mb-4 fade-in space-y-3">
                        <input
                            value={form.name_en}
                            onChange={(e) => setForm({ ...form, name_en: e.target.value })}
                            placeholder={t('admin.itemName_en')}
                            required
                            className="w-full px-4 py-3 rounded-2xl bg-[var(--color-bg)] text-base
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                        />
                        <input
                            value={form.name_ta}
                            onChange={(e) => setForm({ ...form, name_ta: e.target.value })}
                            placeholder={t('admin.itemName_ta')}
                            required
                            className="w-full px-4 py-3 rounded-2xl bg-[var(--color-bg)] text-base
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                        />
                        <div className="flex gap-3">
                            <select
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                className="flex-1 px-4 py-3 rounded-2xl bg-[var(--color-bg)] text-base
                           focus:outline-none cursor-pointer"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {getCategoryEmoji(cat)} {t(`categories.${cat}`)}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="number"
                                value={form.price}
                                onChange={(e) => setForm({ ...form, price: e.target.value })}
                                placeholder="₹ Price"
                                required
                                min="1"
                                className="w-28 px-4 py-3 rounded-2xl bg-[var(--color-bg)] text-base
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                            />
                        </div>
                        <input
                            type="number"
                            value={form.display_order}
                            onChange={(e) => setForm({ ...form, display_order: e.target.value })}
                            placeholder={t('admin.displayOrder')}
                            className="w-full px-4 py-3 rounded-2xl bg-[var(--color-bg)] text-base
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                        />
                        <button
                            type="submit"
                            className="w-full py-3.5 rounded-full bg-[var(--color-primary)] text-white font-bold
                         shadow-lg shadow-[var(--color-primary)]/30 flex items-center justify-center
                         gap-2 min-h-[52px] cursor-pointer"
                        >
                            <Save size={18} />
                            {t('admin.addItem')}
                        </button>
                    </form>
                )}

                {/* Item List */}
                <div className="space-y-3">
                    {items.map((item) => (
                        <div key={item.id}
                            className={`bg-white rounded-3xl p-4 shadow-sm fade-in flex items-center gap-3
                            ${!item.is_available ? 'opacity-60' : ''}`}>
                            {/* Emoji */}
                            <div className="w-12 h-12 rounded-2xl bg-[var(--color-bg)] flex items-center justify-center
                              text-2xl shrink-0">
                                {getCategoryEmoji(item.category)}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-[var(--color-text-primary)] text-sm truncate">
                                    {item.name_en}
                                </h3>
                                <p className="text-xs text-[var(--color-text-secondary)] truncate">{item.name_ta}</p>

                                {/* Price - inline edit */}
                                {editingPrice === item.id ? (
                                    <div className="flex items-center gap-1.5 mt-1">
                                        <span className="text-sm font-bold text-[var(--color-primary)]">₹</span>
                                        <input
                                            type="number"
                                            value={tempPrice}
                                            onChange={(e) => setTempPrice(e.target.value)}
                                            className="w-16 px-2 py-1 rounded-lg bg-[var(--color-bg)] text-sm font-bold
                                 text-[var(--color-primary)] focus:outline-none"
                                            autoFocus
                                        />
                                        <button onClick={() => handlePriceSave(item)}
                                            className="text-[var(--color-primary)] cursor-pointer"><Save size={14} /></button>
                                        <button onClick={() => { setEditingPrice(null); setTempPrice(''); }}
                                            className="text-[var(--color-text-secondary)] cursor-pointer"><X size={14} /></button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => { setEditingPrice(item.id); setTempPrice(String(item.price)); }}
                                        className="text-sm font-bold text-[var(--color-primary)] mt-0.5 cursor-pointer
                               hover:underline"
                                    >
                                        ₹{item.price}
                                    </button>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                {/* Toggle availability */}
                                <button
                                    onClick={() => handleToggleAvailability(item)}
                                    className={`p-2.5 rounded-2xl transition-colors min-w-[44px] min-h-[44px]
                             flex items-center justify-center cursor-pointer
                             ${item.is_available
                                            ? 'bg-green-50 text-[var(--color-primary)]'
                                            : 'bg-red-50 text-red-400'}`}
                                    title={item.is_available ? 'Mark Sold Out' : 'Mark Available'}
                                >
                                    {item.is_available ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                                </button>

                                {/* Delete */}
                                <button
                                    onClick={() => handleDeleteItem(item)}
                                    className="p-2.5 rounded-2xl bg-red-50 text-red-400 hover:bg-red-100
                             transition-colors min-w-[44px] min-h-[44px]
                             flex items-center justify-center cursor-pointer"
                                    title="Delete item"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                open={modal.open}
                title={modal.title}
                message={modal.message}
                onConfirm={confirmAction}
                onCancel={closeModal}
            />
        </div>
    );
}
