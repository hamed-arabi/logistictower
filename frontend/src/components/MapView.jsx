import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { FACTORIES, MINES, WAREHOUSES, IRAN_CENTER, IRAN_ZOOM } from '@/data/iranLocations';
import { STATUS_COLOR } from '@/data/mockData';

// SVG-based DivIcons
function divIcon({ html, size = 22, className = '' }) {
  return L.divIcon({
    html,
    className: `lct-div-icon ${className}`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function vehicleIcon(shipment) {
  const color = STATUS_COLOR[shipment.status].hex;
  const letter = shipment.mode === 'road' ? 'T' : 'W';
  const pulse = shipment.status === 'in_transit' || shipment.status === 'warning' || shipment.status === 'delayed';
  return divIcon({
    size: 22,
    html: `<div class="lct-marker ${pulse ? 'lct-pulse' : ''}" style="background:${color};color:white;width:22px;height:22px;">${letter}</div>`,
  });
}

function facilityIcon(kind) {
  const map = {
    factory:   { bg: '#1E3A8A', glyph: 'F' },
    mine:      { bg: '#475569', glyph: 'M' },
    warehouse: { bg: '#0F766E', glyph: 'W' },
  };
  const m = map[kind];
  return divIcon({
    size: 20,
    html: `
      <div style="
        width:20px;height:20px;border-radius:4px;background:${m.bg};
        color:white;font-size:10px;font-weight:700;display:flex;
        align-items:center;justify-content:center;border:2px solid white;
        box-shadow:0 1px 4px rgba(15,23,42,.35);font-family:'IBM Plex Mono',monospace;
      ">${m.glyph}</div>`,
  });
}

const FACTORY_ICON = facilityIcon('factory');
const MINE_ICON = facilityIcon('mine');
const WAREHOUSE_ICON = facilityIcon('warehouse');

function FlyTo({ target }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo(target, Math.max(map.getZoom(), 7), { duration: 0.8 });
  }, [target, map]);
  return null;
}

export const MapView = ({ shipments, layers, onSelectShipment, flyTarget }) => {
  // memoize routes
  const routes = useMemo(
    () => shipments.filter(s => s.stage !== 'Completed').map(s => ({
      id: s.id, path: s.path, mode: s.mode, color: STATUS_COLOR[s.status].hex,
    })),
    [shipments]
  );

  return (
    <div data-testid="iran-map" className="absolute inset-0">
    <MapContainer
      center={IRAN_CENTER}
      zoom={IRAN_ZOOM}
      minZoom={5}
      maxZoom={12}
      scrollWheelZoom
      zoomControl={false}
      className="absolute inset-0"
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      <FlyTo target={flyTarget} />

      {/* Routes */}
      {layers.routes && routes.map((r) => (
        <Polyline
          key={r.id}
          positions={r.path}
          pathOptions={{
            color: r.color,
            weight: r.mode === 'rail' ? 2.2 : 1.6,
            opacity: 0.55,
            dashArray: r.mode === 'rail' ? '6 4' : null,
          }}
        />
      ))}

      {/* Factories */}
      {layers.factories && FACTORIES.map((f) => (
        <Marker key={f.id} position={f.coords} icon={FACTORY_ICON} />
      ))}

      {/* Mines */}
      {layers.mines && MINES.map((m) => (
        <Marker key={m.id} position={m.coords} icon={MINE_ICON} />
      ))}

      {/* Warehouses */}
      {layers.warehouses && WAREHOUSES.map((w) => (
        <Marker key={w.id} position={w.coords} icon={WAREHOUSE_ICON} />
      ))}

      {/* Shipments / vehicles */}
      {layers.shipments && shipments.map((s) => {
        const isRoad = s.mode === 'road';
        if (isRoad && !layers.trucks) return null;
        if (!isRoad && !layers.rail) return null;
        return (
          <Marker
            key={s.id}
            position={s.position}
            icon={vehicleIcon(s)}
            eventHandlers={{
              click: () => onSelectShipment?.(s),
            }}
          />
        );
      })}
    </MapContainer>
    </div>
  );
};

export default MapView;
