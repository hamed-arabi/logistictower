import { useEffect, useState } from 'react';
import { MagnifyingGlass, Bell, ListChecks, Gauge } from '@phosphor-icons/react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import RoleSwitcher from '@/components/RoleSwitcher';
import ExportMenu from '@/components/ExportMenu';
import RTLToggle from '@/components/RTLToggle';
import { useApp } from '@/context/AppContext';

export const Header = ({ onSearchChange, shipments, events, kpis }) => {
  const { t } = useApp();
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const timeStr = time.toLocaleTimeString('en-GB');
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <header
      data-testid="app-header"
      className="h-14 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-md bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center text-white">
          <Gauge size={20} weight="duotone" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-[15px] font-semibold tracking-tight text-slate-900">{t('app.title')}</span>
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">{t('app.subtitle')}</span>
        </div>
        <Badge variant="secondary" className="ml-3 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-mono text-[11px]">
          {t('app.live')}
        </Badge>
      </div>

      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <div className="relative">
          <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            data-testid="global-search-input"
            placeholder={t('header.search_placeholder')}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="pl-9 h-9 bg-slate-50/80 border-slate-200 focus-visible:ring-blue-500 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <RoleSwitcher />
        <ExportMenu shipments={shipments || []} events={events || []} kpis={kpis || []} />
        <LanguageSwitcher />
        <RTLToggle />

        <div className="hidden lg:flex flex-col items-end leading-tight ml-1 pl-2 border-l border-slate-200">
          <span data-testid="header-clock" className="text-sm font-mono font-medium text-slate-900 tabular-nums">{timeStr}</span>
          <span className="text-[11px] text-slate-500">{dateStr}</span>
        </div>
        <button
          data-testid="notifications-button"
          className="relative w-9 h-9 rounded-md border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors"
          aria-label={t('header.notifications')}
        >
          <Bell size={18} weight="regular" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-semibold flex items-center justify-center">3</span>
        </button>
        <button
          data-testid="tasks-button"
          className="w-9 h-9 rounded-md border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors"
          aria-label={t('header.tasks')}
        >
          <ListChecks size={18} weight="regular" />
        </button>
        <div data-testid="user-profile" className="flex items-center gap-2 pl-2 ml-1 border-l border-slate-200">
          <img
            src="https://images.pexels.com/photos/4797690/pexels-photo-4797690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=80&w=80"
            alt="User"
            className="w-8 h-8 rounded-full object-cover border border-slate-200"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
