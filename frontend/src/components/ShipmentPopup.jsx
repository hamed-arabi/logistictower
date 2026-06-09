import { X, MapPin, Package, Truck, Train, Clock, User, Buildings, ArrowRight } from '@phosphor-icons/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { STATUS_COLOR, TIMELINE_STAGES } from '@/data/mockData';
import { useApp } from '@/context/AppContext';

function fmtETA(iso, hours) {
  const d = new Date(iso);
  const date = d.toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const overdue = hours < 0;
  return { date, overdue, hoursAbs: Math.abs(Math.round(hours)) };
}

export const ShipmentPopup = ({ shipment, onClose, onTrack }) => {
  const { t } = useApp();
  if (!shipment) return null;
  const status = STATUS_COLOR[shipment.status];
  const eta = fmtETA(shipment.eta, shipment.eta_hours);
  const stageIdx = TIMELINE_STAGES.indexOf(shipment.stage);

  return (
    <div
      data-testid="shipment-popup"
      className="absolute top-3 right-[15.5rem] rtl:right-auto rtl:left-[15.5rem] z-[500] w-[340px] bg-white border border-slate-200 shadow-2xl rounded-xl overflow-hidden"
    >
      <div className="flex items-start justify-between px-4 pt-3 pb-2 border-b border-slate-200">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span data-testid="shipment-popup-id" className="text-[13px] font-mono font-semibold text-slate-900">{shipment.id}</span>
            <Badge className={`rounded-md text-[10px] uppercase tracking-wider ${status.bg} ${status.text} ${status.border} border`}>
              {status.label}
            </Badge>
          </div>
          <span className="text-[11px] text-slate-500 mt-0.5">{shipment.contractor} · {shipment.vehicle}</span>
        </div>
        <button
          data-testid="shipment-popup-close"
          onClick={onClose}
          className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-500"
          aria-label="Close"
        >
          <X size={16} />
        </button>
      </div>

      <div className="px-4 py-3 space-y-3 text-sm">
        <Row icon={<Package size={14} className="text-slate-500" />} label="Material" value={`${shipment.material} · ${shipment.weight_t}t`} />
        <Row
          icon={<MapPin size={14} className="text-slate-500" />}
          label="Route"
          value={
            <span className="flex items-center gap-1.5 text-slate-800">
              <span className="font-medium">{shipment.origin_city}</span>
              <ArrowRight size={12} className="text-slate-400" />
              <span className="font-medium">{shipment.dest_city}</span>
            </span>
          }
        />
        <Row icon={<Buildings size={14} className="text-slate-500" />} label="Origin"      value={shipment.origin} />
        <Row icon={<Buildings size={14} className="text-slate-500" />} label="Destination" value={shipment.destination} />
        <Row
          icon={shipment.mode === 'road' ? <Truck size={14} className="text-slate-500" /> : <Train size={14} className="text-slate-500" />}
          label="Mode"
          value={shipment.mode === 'road' ? 'Road' : 'Rail'}
        />
        {shipment.driver && <Row icon={<User size={14} className="text-slate-500" />} label="Driver" value={shipment.driver} />}
        <Row
          icon={<Clock size={14} className="text-slate-500" />}
          label="ETA"
          value={
            <span className={eta.overdue ? 'text-red-700 font-medium' : 'text-slate-900'}>
              {eta.date} {eta.overdue ? `· overdue ${eta.hoursAbs}h` : `· in ${eta.hoursAbs}h`}
            </span>
          }
        />

        {/* Progress bar */}
        <div className="pt-1">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span>Progress</span>
            <span className="font-mono">{Math.round(shipment.progress * 100)}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${Math.max(2, shipment.progress * 100)}%`, background: status.hex }}
            />
          </div>
        </div>

        {/* Mini timeline */}
        <div className="grid grid-cols-6 gap-1 pt-1">
          {TIMELINE_STAGES.map((s, i) => (
            <div key={s} className="flex flex-col items-center">
              <span
                className={[
                  'w-3 h-3 rounded-full border',
                  i <= stageIdx ? 'bg-blue-700 border-blue-700' : 'bg-white border-slate-300',
                ].join(' ')}
              />
              <span className={`mt-1 text-[9px] ${i === stageIdx ? 'text-blue-800 font-semibold' : 'text-slate-500'}`}>
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-3 border-t border-slate-200 bg-slate-50/60 flex gap-2">
        <Button
          data-testid="shipment-popup-track"
          size="sm"
          className="flex-1 bg-blue-700 hover:bg-blue-800 text-white"
          onClick={() => onTrack?.(shipment)}
        >
          Track Live
        </Button>
        <Button
          data-testid="shipment-popup-details"
          size="sm"
          variant="outline"
          className="flex-1 border-slate-300"
        >
          Full Details
        </Button>
      </div>
    </div>
  );
};

const Row = ({ icon, label, value }) => (
  <div className="flex items-start justify-between gap-3">
    <span className="flex items-center gap-1.5 text-[12px] text-slate-500 min-w-[80px]">
      {icon}
      {label}
    </span>
    <span className="text-[13px] text-slate-800 text-right flex-1">{value}</span>
  </div>
);

export default ShipmentPopup;
