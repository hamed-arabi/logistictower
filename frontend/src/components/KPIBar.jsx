import {
  Path, Truck, Train, Clock, Warning, Stack, Target, CheckCircle, ChartLine,
  TrendUp, TrendDown
} from '@phosphor-icons/react';
import { useApp } from '@/context/AppContext';

const ICONS = { Path, Truck, Train, Clock, Warning, Stack, Target, CheckCircle, ChartLine };

export const KPIBar = ({ kpis }) => {
  const { t } = useApp();
  return (
    <div data-testid="kpi-bar" className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
      {kpis.map((k) => {
        const Icon = ICONS[k.icon] || Path;
        const up = k.trend >= 0;
        const Trend = up ? TrendUp : TrendDown;
        return (
          <div
            key={k.id}
            data-testid={`kpi-${k.id}`}
            className="bg-white border border-slate-200 rounded-lg p-2.5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500 leading-tight">{t(`kpis.${k.id}`, k.label)}</span>
              <span className="w-6 h-6 rounded-md bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <Icon size={13} weight="duotone" />
              </span>
            </div>
            <div className="mt-2 flex items-end justify-between">
              <span data-testid={`kpi-${k.id}-value`} className="text-2xl font-mono font-medium tracking-tight text-slate-900 leading-none">
                {k.value}
              </span>
              <span
                className={[
                  'flex items-center gap-0.5 text-[10.5px] font-mono font-medium',
                  up ? 'text-green-700' : 'text-red-700',
                ].join(' ')}
              >
                <Trend size={11} weight="bold" />
                {up ? '+' : ''}{k.trend}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPIBar;
