import { STATUS_COLOR } from '@/data/mockData';

export const StatusLegend = () => {
  const entries = [
    ['on_time', 'On Time'],
    ['warning', 'Warning'],
    ['delayed', 'Delayed'],
    ['in_transit', 'In Transit'],
  ];
  return (
    <div
      data-testid="status-legend"
      className="absolute top-3 left-3 z-[400] bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg rounded-xl px-3 py-2 flex items-center gap-4"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500 mr-1">Status</span>
      {entries.map(([k, label]) => (
        <div key={k} className="flex items-center gap-1.5 text-[12px] text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: STATUS_COLOR[k].hex }} />
          {label}
        </div>
      ))}
    </div>
  );
};

export default StatusLegend;
