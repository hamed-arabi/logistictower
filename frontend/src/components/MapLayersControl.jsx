import { Truck, Train, Factory, Warehouse, Package, Path, Warning, TrafficCone, Stack } from '@phosphor-icons/react';
import { Switch } from '@/components/ui/switch';
import { useApp } from '@/context/AppContext';

const LAYERS = [
  { key: 'trucks',     icon: Truck },
  { key: 'rail',       icon: Train },
  { key: 'factories',  icon: Factory },
  { key: 'mines',      icon: Stack },
  { key: 'warehouses', icon: Warehouse },
  { key: 'shipments',  icon: Package },
  { key: 'routes',     icon: Path },
  { key: 'events',     icon: Warning },
  { key: 'traffic',    icon: TrafficCone },
];

export const MapLayersControl = ({ layers, onToggle }) => {
  const { t } = useApp();
  return (
    <div
      data-testid="map-layers-control"
      className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-[400] w-56 bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg rounded-xl p-3"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">{t('layers.title')}</span>
        <span className="text-[10px] font-mono text-slate-400">{Object.values(layers).filter(Boolean).length}/{LAYERS.length}</span>
      </div>
      <div className="space-y-1.5">
        {LAYERS.map(({ key, icon: Icon }) => (
          <label
            key={key}
            data-testid={`layer-toggle-${key}`}
            className="flex items-center justify-between gap-2 px-1.5 py-1 rounded-md hover:bg-slate-50 cursor-pointer"
          >
            <span className="flex items-center gap-2 text-slate-700 text-[13px]">
              <Icon size={15} weight="duotone" className="text-slate-500" />
              {t(`layers.${key}`)}
            </span>
            <Switch
              checked={!!layers[key]}
              onCheckedChange={(v) => onToggle(key, v)}
              className="data-[state=checked]:bg-blue-700"
            />
          </label>
        ))}
      </div>
    </div>
  );
};

export default MapLayersControl;
