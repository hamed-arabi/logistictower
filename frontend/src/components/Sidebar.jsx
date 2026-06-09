import { Link, useLocation } from 'react-router-dom';
import {
  SquaresFour, Package, Truck, Train, Warning, UsersThree, Stack, ChartBar, Question
} from '@phosphor-icons/react';
import { useApp } from '@/context/AppContext';

const ITEMS = [
  { key: 'dashboard',   path: '/',            icon: SquaresFour },
  { key: 'shipments',   path: '/shipments',   icon: Package },
  { key: 'road',        path: '/road',        icon: Truck },
  { key: 'rail',        path: '/rail',        icon: Train },
  { key: 'events',      path: '/events',      icon: Warning },
  { key: 'contractors', path: '/contractors', icon: UsersThree },
  { key: 'inventory',   path: '/inventory',   icon: Stack },
  { key: 'analytics',   path: '/analytics',   icon: ChartBar },
];

export const Sidebar = () => {
  const location = useLocation();
  const current = location.pathname;
  const { t, roleDef } = useApp();
  const items = ITEMS.filter((i) => !roleDef.hidden_nav.includes(i.key));

  return (
    <aside
      data-testid="app-sidebar"
      className="w-60 fixed left-0 rtl:left-auto rtl:right-0 top-14 bottom-0 border-r rtl:border-r-0 rtl:border-l border-slate-200 bg-white/95 z-40 flex flex-col"
    >
      <div className="px-4 pt-5 pb-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">{t('nav.operations')}</span>
      </div>
      <nav className="flex-1 px-2">
        {items.map(({ key, path, icon: Icon }) => {
          const active = current === path || (path === '/' && current === '/');
          return (
            <Link
              key={key}
              to={path}
              data-testid={`nav-${key}`}
              className={[
                'group relative flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors my-0.5',
                active
                  ? 'bg-blue-50 text-blue-800 font-medium'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
              ].join(' ')}
            >
              {active && <span className="absolute left-0 rtl:left-auto rtl:right-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full rtl:rounded-r-none rtl:rounded-l-full bg-blue-700" />}
              <Icon size={18} weight={active ? 'fill' : 'regular'} />
              <span>{t(`nav.${key}`)}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-slate-200 mt-2">
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <Question size={14} />
          <span>{t('nav.version')}</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
