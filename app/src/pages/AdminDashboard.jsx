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
    image_url: '',
};

export default function AdminDashboard() {
    const { t } = useTranslation();
    const { user, logout } = useAuth();
    const { items, loading } = useMenu();
    const navigate = useNavigate();

    const [showAddForm, setShowAddForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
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

    const handleSaveItem = (e) => {
        e.preventDefault();
        const itemData = {
            name_en: form.name_en.trim(),
            name_ta: form.name_ta.trim(),
            category: form.category,
            price: parseFloat(form.price),
            display_order: parseInt(form.display_order) || 0,
            image_url: form.image_url ? form.image_url.trim() : '',
            is_available: true,
        };

        if (isEditing && editingId) {
            openModal(
                'Edit Item',
                `Update "${itemData.name_en}"?`,
                async () => {
                    await updateDoc(doc(db, 'mission_menu', editingId), itemData);
                    setForm(EMPTY_FORM);
                    setShowAddForm(false);
                    setIsEditing(false);
                    setEditingId(null);
                }
            );
        } else {
            openModal(
                t('admin.addItem'),
                `Add "${itemData.name_en}" (₹${itemData.price})?`,
                async () => {
                    await addDoc(collection(db, 'mission_menu'), itemData);
                    setForm(EMPTY_FORM);
                    setShowAddForm(false);
                }
            );
        }
    };

    const handleEditClick = (item) => {
        setForm({
            name_en: item.name_en,
            name_ta: item.name_ta,
            category: item.category,
            price: item.price,
            display_order: item.display_order,
            image_url: item.image_url || '',
        });
        setEditingId(item.id);
        setIsEditing(true);
        setShowAddForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
                {/* Add/Edit Button */}
                <button
                    onClick={() => {
                        setShowAddForm(!showAddForm);
                        setForm(EMPTY_FORM);
                        setIsEditing(false);
                    }}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]
                     text-white font-bold text-base shadow-lg shadow-[var(--color-primary)]/30
                     hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2
                     min-h-[52px] mb-4 cursor-pointer"
                >
                    {showAddForm && !isEditing ? <X size={18} /> : <Plus size={18} />}
                    {showAddForm && !isEditing ? t('admin.cancel') : t('admin.addItem')}
                </button>

                {/* Add/Edit Form */}
                {showAddForm && (
                    <form onSubmit={handleSaveItem}
                        className="bg-white rounded-3xl p-5 shadow-sm mb-4 fade-in space-y-3 relative">

                        {isEditing && (
                            <button type="button" onClick={() => { setShowAddForm(false); setForm(EMPTY_FORM); setIsEditing(false); }}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        )}

                        <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
                            {isEditing ? 'Edit Item' : t('admin.addItem')}
                        </h3>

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

                        {/* Image URL Input */}
                        <input
                            value={form.image_url || ''}
                            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                            placeholder="Image URL (optional)"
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
                            {isEditing ? 'Update Item' : t('admin.addItem')}
                        </button>
                    </form>
                )}

                {/* Item List */}
                <div className="space-y-3">
                    {items.map((item) => (
                        <div key={item.id}
                            className={`bg-white rounded-3xl p-4 shadow-sm fade-in flex items-center gap-3
                            ${!item.is_available ? 'opacity-60' : ''}`}>
                            {/* Image/Emoji Preview */}
                            <div className="w-16 h-16 rounded-2xl bg-[var(--color-bg)] flex items-center justify-center shrink-0 overflow-hidden relative">
                                {item.image_url ? (
                                    <img src={item.image_url} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl">{getCategoryEmoji(item.category)}</span>
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0 pointer-events-none">
                                <h3 className="font-semibold text-[var(--color-text-primary)] text-sm truncate">
                                    {item.name_en}
                                </h3>
                                <p className="text-xs text-[var(--color-text-secondary)] truncate">{item.name_ta}</p>
                                <div className="text-sm font-bold text-[var(--color-primary)] mt-0.5">
                                    ₹{item.price}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                {/* Edit Button */}
                                <button
                                    onClick={() => handleEditClick(item)}
                                    className="p-2.5 rounded-2xl bg-blue-50 text-blue-500 hover:bg-blue-100
                                        transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                                >
                                    <Save size={18} />
                                </button>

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
