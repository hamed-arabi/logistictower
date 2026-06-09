import { Truck, Train, Factory, Warehouse, Package, Path, Warning, TrafficCone, Stack } from '@phosphor-icons/react';
import { Switch } from '@/components/ui/switch';

const LAYERS = [
  { key: 'trucks',     label: 'Trucks',     icon: Truck },
  { key: 'rail',       label: 'Rail',       icon: Train },
  { key: 'factories',  label: 'Factories',  icon: Factory },
  { key: 'mines',      label: 'Mines',      icon: Stack },
  { key: 'warehouses', label: 'Warehouses', icon: Warehouse },
  { key: 'shipments',  label: 'Shipments',  icon: Package },
  { key: 'routes',     label: 'Routes',     icon: Path },
  { key: 'events',     label: 'Events',     icon: Warning },
  { key: 'traffic',    label: 'Traffic',    icon: TrafficCone },
];

export const MapLayersControl = ({ layers, onToggle }) => {
  return (
    <div
      data-testid="map-layers-control"
      className="absolute top-3 right-3 z-[400] w-56 bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg rounded-xl p-3"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Map Layers</span>
        <span className="text-[10px] font-mono text-slate-400">{Object.values(layers).filter(Boolean).length}/{LAYERS.length}</span>
      </div>
      <div className="space-y-1.5">
        {LAYERS.map(({ key, label, icon: Icon }) => (
          <label
            key={key}
            data-testid={`layer-toggle-${key}`}
            className="flex items-center justify-between gap-2 px-1.5 py-1 rounded-md hover:bg-slate-50 cursor-pointer"
          >
            <span className="flex items-center gap-2 text-slate-700 text-[13px]">
              <Icon size={15} weight="duotone" className="text-slate-500" />
              {label}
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
