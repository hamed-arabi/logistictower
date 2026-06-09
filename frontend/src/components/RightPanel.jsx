import { Warning, Clock, Truck, Package, Path, Lightning, LockKey } from '@phosphor-icons/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import { useApp } from '@/context/AppContext';
import { EVENT_TYPE_KEY } from '@/i18n/translations';

const ICONS = { Clock, Warning, Truck, Package };

const SEVERITY = {
  high:   { dot: 'bg-red-500',    text: 'text-red-700',    bg: 'bg-red-50',    border: 'border-red-200',    labelKey: 'severity_high' },
  medium: { dot: 'bg-amber-500',  text: 'text-amber-700',  bg: 'bg-amber-50',  border: 'border-amber-200',  labelKey: 'severity_medium' },
  low:    { dot: 'bg-blue-500',   text: 'text-blue-700',   bg: 'bg-blue-50',   border: 'border-blue-200',   labelKey: 'severity_low' },
};

function timeAgo(iso) {
  const m = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m}m ago`;
  return `${Math.round(m / 60)}h ago`;
}

export const RightPanel = ({ events, onSelectEvent }) => {
  const { t, roleDef } = useApp();
  return (
    <aside
      data-testid="right-panel"
      className="w-[15.5rem] hidden lg:flex flex-col border-l rtl:border-l-0 rtl:border-r border-slate-200 bg-white/95"
    >
      <div className="px-4 py-3 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">{t('events.title')}</span>
          <Badge className="rounded-md bg-red-50 text-red-700 border border-red-200 font-mono text-[10px]">{events.length}</Badge>
        </div>
        <p className="text-[11px] text-slate-500 mt-1 leading-snug">{t('events.subtitle')}</p>
      </div>

      <ScrollArea className="flex-1 lct-scroll">
        <div className="p-3 space-y-2.5">
          {events.map((evt) => {
            const Icon = ICONS[evt.icon] || Warning;
            const sev = SEVERITY[evt.severity];
            const canAct = roleDef.can_act_on.includes(evt.type);
            const typeKey = EVENT_TYPE_KEY[evt.type];
            const typeLabel = typeKey ? t(`events.${typeKey}`) : evt.type;
            return (
              <div
                key={evt.id}
                data-testid={`event-card-${evt.id}`}
                className={`group rounded-lg border ${sev.border} bg-white hover:shadow-md transition-shadow p-3`}
              >
                <div className="flex items-start gap-2">
                  <div className={`w-7 h-7 rounded-md ${sev.bg} flex items-center justify-center ${sev.text} shrink-0`}>
                    <Icon size={15} weight="duotone" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[12.5px] font-medium text-slate-900 leading-tight">{typeLabel}</span>
                      <Badge className={`rounded-md text-[9px] uppercase tracking-wider ${sev.bg} ${sev.text} ${sev.border} border`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sev.dot} mr-1`} />
                        {t(`events.${sev.labelKey}`)}
                      </Badge>
                    </div>
                    <p className="text-[11.5px] text-slate-600 mt-1 leading-snug line-clamp-2">{evt.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-[10.5px] text-slate-500">
                      <span className="flex items-center gap-1"><Path size={11} /> {evt.location}</span>
                      <span>·</span>
                      <span>{timeAgo(evt.created_at)}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center gap-2 text-[10.5px]">
                        <span className="text-slate-500">{t('events.owner')}:</span>
                        <span className="font-medium text-slate-800">{evt.owner}</span>
                      </div>
                      <span className="text-[10.5px] font-mono text-red-700 bg-red-50 border border-red-200 rounded px-1.5 py-0.5">
                        +{evt.eta_impact_h}h {t('events.eta_impact')}
                      </span>
                    </div>
                    <Button
                      data-testid={`event-action-${evt.id}`}
                      size="sm"
                      disabled={!canAct}
                      className={[
                        'w-full mt-2 h-7 text-[11px]',
                        canAct
                          ? 'bg-slate-900 hover:bg-slate-800 text-white'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed',
                      ].join(' ')}
                      onClick={() => {
                        if (!canAct) {
                          toast.error(t('events.action_blocked'));
                          return;
                        }
                        onSelectEvent?.(evt);
                        toast.success(`${t('events.action_dispatched')} ${evt.id}`, { description: typeLabel });
                      }}
                    >
                      {canAct ? (
                        <>
                          <Lightning size={12} weight="fill" className="mr-1" />
                          {t('events.take_action')}
                        </>
                      ) : (
                        <>
                          <LockKey size={12} weight="fill" className="mr-1" />
                          {t('events.action_blocked')}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
};

export default RightPanel;
