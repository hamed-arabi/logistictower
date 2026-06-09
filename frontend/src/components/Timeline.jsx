import { CheckCircle, Circle, ArrowsClockwise } from '@phosphor-icons/react';
import { TIMELINE_STAGES } from '@/data/mockData';
import { useApp } from '@/context/AppContext';

export const Timeline = ({ activeIndex = 2, counts = {} }) => {
  const { t } = useApp();
  return (
    <div data-testid="timeline" className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">{t('timeline.title')}</span>
          <ArrowsClockwise size={11} className="text-slate-400" />
        </div>
        <span className="text-[11px] text-slate-500 font-mono">{new Date().toLocaleDateString()}</span>
      </div>

      <div className="relative flex items-center justify-between">
        <div className="absolute left-3 right-3 top-1/2 h-[2px] bg-slate-200 -translate-y-1/2" />
        <div
          className="absolute left-3 top-1/2 h-[2px] bg-blue-700 -translate-y-1/2 transition-all"
          style={{ width: `calc(${(activeIndex / (TIMELINE_STAGES.length - 1)) * 100}% - 1.5rem)` }}
        />
        {TIMELINE_STAGES.map((stage, i) => {
          const done = i < activeIndex;
          const active = i === activeIndex;
          return (
            <div key={stage} data-testid={`timeline-stage-${stage.toLowerCase().replace(' ', '-')}`} className="relative z-10 flex flex-col items-center w-full">
              <div
                className={[
                  'w-6 h-6 rounded-full flex items-center justify-center border-2 bg-white transition-colors',
                  done
                    ? 'border-blue-700 text-blue-700'
                    : active
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-300 text-slate-400',
                ].join(' ')}
              >
                {done ? <CheckCircle size={14} weight="fill" /> : <Circle size={10} weight={active ? 'fill' : 'regular'} />}
              </div>
              <span className={`mt-1.5 text-[11px] font-medium ${active ? 'text-blue-800' : done ? 'text-slate-700' : 'text-slate-500'}`}>
                {t(`timeline.${stage}`, stage)}
              </span>
              <span className="text-[10px] font-mono text-slate-400">{counts[stage] ?? '—'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
