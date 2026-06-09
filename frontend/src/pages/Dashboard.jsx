import { useEffect, useMemo, useRef, useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MapView from '@/components/MapView';
import MapLayersControl from '@/components/MapLayersControl';
import StatusLegend from '@/components/StatusLegend';
import RightPanel from '@/components/RightPanel';
import KPIBar from '@/components/KPIBar';
import Timeline from '@/components/Timeline';
import ShipmentPopup from '@/components/ShipmentPopup';
import { generateShipments, generateEvents, generateKPIs, TIMELINE_STAGES } from '@/data/mockData';
import { toast } from 'sonner';

const DEFAULT_LAYERS = {
  trucks: true, rail: true, factories: true, mines: true,
  warehouses: true, shipments: true, routes: true, events: true, traffic: false,
};

export default function Dashboard() {
  const [shipments, setShipments] = useState(() => generateShipments(150));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const events = useMemo(() => generateEvents(shipments), []);
  const [layers, setLayers] = useState(DEFAULT_LAYERS);
  const [selected, setSelected] = useState(null);
  const [flyTarget, setFlyTarget] = useState(null);
  const [search, setSearch] = useState('');

  // Simulated real-time movement: advance progress of in-transit shipments
  useEffect(() => {
    const t = setInterval(() => {
      setShipments((prev) =>
        prev.map((s) => {
          if (s.status === 'on_time' && s.progress >= 0.999) return s;
          if (s.stage === 'Completed') return s;
          const speed = s.mode === 'rail' ? 0.004 : 0.0065;
          const jitter = Math.random() * 0.002;
          let np = Math.min(1, s.progress + speed + jitter);
          if (s.status === 'delayed') np = Math.min(1, s.progress + speed * 0.3);
          const idx = Math.min(s.path.length - 1, Math.floor(np * (s.path.length - 1)));
          const stage =
            np <= 0.02 ? 'Loading' :
            np <= 0.08 ? 'Departure' :
            np < 0.9 ? 'In Transit' :
            np < 0.97 ? 'Arrival' :
            np < 1.0 ? 'Unloading' : 'Completed';
          return { ...s, progress: np, position: s.path[idx], stage };
        })
      );
    }, 2200);
    return () => clearInterval(t);
  }, []);

  const kpis = useMemo(() => generateKPIs(shipments), [shipments]);

  // Filter shipments by search
  const visibleShipments = useMemo(() => {
    if (!search) return shipments;
    const q = search.toLowerCase();
    return shipments.filter((s) =>
      s.id.toLowerCase().includes(q) ||
      s.material.toLowerCase().includes(q) ||
      s.origin_city.toLowerCase().includes(q) ||
      s.dest_city.toLowerCase().includes(q) ||
      s.contractor.toLowerCase().includes(q) ||
      s.vehicle.toLowerCase().includes(q)
    );
  }, [search, shipments]);

  // Stage counts for timeline
  const stageCounts = useMemo(() => {
    const counts = {};
    TIMELINE_STAGES.forEach((s) => { counts[s] = 0; });
    shipments.forEach((s) => { counts[s.stage] = (counts[s.stage] || 0) + 1; });
    return counts;
  }, [shipments]);

  // Active index for timeline = stage with the most active shipments
  const activeIdx = useMemo(() => {
    let max = -1; let idx = 2;
    TIMELINE_STAGES.forEach((s, i) => {
      if (s === 'Completed') return;
      if ((stageCounts[s] || 0) > max) { max = stageCounts[s] || 0; idx = i; }
    });
    return idx;
  }, [stageCounts]);

  const handleLayer = (key, value) => setLayers((p) => ({ ...p, [key]: value }));

  const handleSelectShipment = (s) => {
    setSelected(s);
    setFlyTarget(s.position);
  };

  const handleSelectEvent = (evt) => {
    const shp = shipments.find((s) => s.id === evt.shipment_id);
    if (shp) handleSelectShipment(shp);
  };

  return (
    <div className="bg-slate-50 text-slate-900 font-sans h-screen overflow-hidden">
      <Header onSearchChange={setSearch} shipments={shipments} events={events} kpis={kpis} />
      <Sidebar />

      <div className="ml-60 rtl:ml-0 rtl:mr-60 mt-14 h-[calc(100vh-3.5rem)] flex flex-row">
        {/* Center: Map area */}
        <main className="flex-1 relative flex flex-col bg-slate-50 overflow-hidden">
          <div className="relative flex-1">
            <MapView
              shipments={visibleShipments}
              layers={layers}
              onSelectShipment={handleSelectShipment}
              flyTarget={flyTarget}
            />
            <StatusLegend />
            <MapLayersControl layers={layers} onToggle={handleLayer} />
            {selected && (
              <ShipmentPopup
                shipment={selected}
                onClose={() => setSelected(null)}
                onTrack={(s) => {
                  toast.success(`Live tracking enabled`, { description: `${s.id} · ${s.vehicle}` });
                  setFlyTarget([s.position[0], s.position[1]]);
                }}
              />
            )}
          </div>

          {/* Bottom panel: KPIs + Timeline */}
          <div className="border-t border-slate-200 bg-white/85 backdrop-blur-md p-3 space-y-2.5 max-h-[42vh] overflow-y-auto lct-scroll">
            <KPIBar kpis={kpis} />
            <Timeline activeIndex={activeIdx} counts={stageCounts} />
          </div>
        </main>

        <RightPanel events={events} onSelectEvent={handleSelectEvent} />
      </div>
    </div>
  );
}
