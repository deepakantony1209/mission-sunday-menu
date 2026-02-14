import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn, Eye, EyeOff } from 'lucide-react';

export default function AdminLogin() {
    const { t } = useTranslation();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(t('admin.loginError'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-5 pb-20">
            <div className="w-full max-w-[400px] fade-in">
                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]
                          flex items-center justify-center shadow-xl shadow-[var(--color-primary)]/20 mb-4">
                        <ShieldCheck size={32} className="text-white" strokeWidth={2} />
                    </div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">{t('admin.login')}</h1>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}
                    className="bg-white rounded-3xl p-6 shadow-sm space-y-4">
                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm font-medium px-4 py-3 rounded-2xl text-center">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
                            {t('admin.email')}
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-2xl bg-[var(--color-bg)] border border-transparent
                         focus:border-[var(--color-primary)] focus:outline-none transition-colors
                         text-[var(--color-text-primary)] text-base"
                            placeholder="admin@church.org"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
                            {t('admin.password')}
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 pr-12 rounded-2xl bg-[var(--color-bg)] border border-transparent
                           focus:border-[var(--color-primary)] focus:outline-none transition-colors
                           text-[var(--color-text-primary)] text-base"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[var(--color-text-secondary)]
                           hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]
                       text-white font-bold text-base shadow-lg shadow-[var(--color-primary)]/30
                       hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2
                       min-h-[52px] disabled:opacity-60 cursor-pointer"
                    >
                        <LogIn size={18} />
                        {loading ? '...' : t('admin.signIn')}
                    </button>
                </form>
            </div>
        </div>
    );
}
