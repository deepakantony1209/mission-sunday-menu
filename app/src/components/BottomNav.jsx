import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, ShieldCheck } from 'lucide-react';

export default function BottomNav() {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();

    const tabs = [
        { key: 'menu', path: '/', icon: UtensilsCrossed, label: t('nav.menu') },
        { key: 'admin', path: '/admin', icon: ShieldCheck, label: t('nav.admin') },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 h-20
                    bg-white/95 backdrop-blur-xl
                    shadow-[0px_-4px_20px_rgba(0,0,0,0.05)]
                    border-t border-black/5">
            <div className="max-w-[600px] mx-auto h-full flex items-center justify-around px-5">
                {tabs.map(({ key, path, icon: Icon, label }) => {
                    const isActive = location.pathname === path ||
                        (path === '/admin' && location.pathname.startsWith('/admin'));
                    return (
                        <button
                            key={key}
                            onClick={() => navigate(path)}
                            className={`flex flex-col items-center gap-1 min-w-[64px] min-h-[44px]
                          pt-2 transition-all duration-200 cursor-pointer
                          ${isActive
                                    ? 'text-[var(--color-primary)]'
                                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
                        >
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 1.5} />
                            <span className="text-xs font-semibold">{label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
