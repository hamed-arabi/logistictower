import { FACTORIES, MINES, WAREHOUSES, IRAN_CITIES } from './iranLocations';

const MATERIALS = [
  'Iron Ore Pellet', 'Hot Briquetted Iron (HBI)', 'Hot Rolled Coil', 'Cold Rolled Coil',
  'Galvanized Sheet', 'Slabs', 'Billets', 'Rebar', 'Wire Rod', 'Coking Coal',
  'Steel Beams', 'Steel Pipes', 'Pig Iron', 'Sponge Iron',
];

const CONTRACTORS = [
  'Pars Logistics', 'Iran Rail Cargo', 'Mehr Trans', 'Aria Freight',
  'Kavir Transport', 'Bandar Express', 'Sahand Carriers', 'Zagros Logistics',
];

const DRIVERS = [
  'Reza M.', 'Ali H.', 'Mohammad K.', 'Hossein P.', 'Amir S.', 'Saeed N.',
  'Mehdi T.', 'Hamid R.', 'Javad B.', 'Kazem F.', 'Babak Z.', 'Farhad L.',
];

const STATUSES = ['on_time', 'warning', 'delayed', 'in_transit'];
const STATUS_WEIGHTS = [0.45, 0.18, 0.12, 0.25]; // weighted

function pickWeighted(items, weights) {
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < items.length; i++) {
    acc += weights[i];
    if (r <= acc) return items[i];
  }
  return items[items.length - 1];
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pad(n, w = 4) { return String(n).padStart(w, '0'); }

// Linear interpolation between two coords with progress 0..1
function lerp(a, b, t) { return a + (b - a) * t; }
export function interpolateCoords(from, to, t) {
  return [lerp(from[0], to[0], t), lerp(from[1], to[1], t)];
}

// Add a small curve perpendicular to the segment for visual interest
export function curvedRoute(from, to, samples = 32, curveAmount = 0.07) {
  const path = [];
  const dx = to[1] - from[1];
  const dy = to[0] - from[0];
  // perpendicular vector
  const px = -dy;
  const py = dx;
  const norm = Math.sqrt(px * px + py * py) || 1;
  const offX = (px / norm) * curveAmount * Math.sqrt(dx * dx + dy * dy);
  const offY = (py / norm) * curveAmount * Math.sqrt(dx * dx + dy * dy);
  const mid = [from[0] + dy / 2 + offY, from[1] + dx / 2 + offX];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    // quadratic bezier
    const lat = (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * mid[0] + t * t * to[0];
    const lng = (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * mid[1] + t * t * to[1];
    path.push([lat, lng]);
  }
  return path;
}

let seed = 1;
function rnd() {
  // deterministic seeded PRNG for stable data on load
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
}

function rndPick(arr) { return arr[Math.floor(rnd() * arr.length)]; }

function rndStatus() {
  const r = rnd();
  let acc = 0;
  for (let i = 0; i < STATUSES.length; i++) {
    acc += STATUS_WEIGHTS[i];
    if (r <= acc) return STATUSES[i];
  }
  return 'in_transit';
}

// Build node pool for origins/destinations
const ORIGIN_POOL = [...MINES, ...FACTORIES];
const DEST_POOL = [...FACTORIES, ...WAREHOUSES];

function isoEta(hoursAhead) {
  const d = new Date(Date.now() + hoursAhead * 3600 * 1000);
  return d.toISOString();
}

export function generateShipments(count = 150) {
  seed = 7;
  const shipments = [];
  for (let i = 1; i <= count; i++) {
    const origin = rndPick(ORIGIN_POOL);
    let dest = rndPick(DEST_POOL);
    let safety = 0;
    while (dest.id === origin.id && safety < 5) { dest = rndPick(DEST_POOL); safety++; }
    const mode = rnd() > 0.35 ? 'road' : 'rail';
    const status = rndStatus();
    const progress = status === 'in_transit' || status === 'warning' || status === 'delayed'
      ? 0.05 + rnd() * 0.9
      : (rnd() > 0.5 ? 0.0 : 1.0); // not in transit -> at origin or destination
    const path = curvedRoute(origin.coords, dest.coords, 48, mode === 'rail' ? 0.04 : 0.08);
    const pos = path[Math.min(path.length - 1, Math.floor(progress * (path.length - 1)))];
    const etaHours = status === 'delayed'
      ? -1 - rnd() * 12 // overdue
      : status === 'warning' ? rnd() * 4
      : 2 + rnd() * 36;
    shipments.push({
      id: `SHP-${pad(i)}`,
      material: rndPick(MATERIALS),
      origin: origin.name,
      origin_city: origin.city,
      destination: dest.name,
      dest_city: dest.city,
      mode,
      status,
      progress,
      path,
      position: pos,
      eta: isoEta(etaHours),
      eta_hours: etaHours,
      contractor: rndPick(CONTRACTORS),
      driver: mode === 'road' ? rndPick(DRIVERS) : null,
      vehicle: mode === 'road'
        ? `TRK-${pad(1000 + Math.floor(rnd() * 8999), 4)}`
        : `WGN-${pad(2000 + Math.floor(rnd() * 7999), 4)}`,
      weight_t: Math.floor(15 + rnd() * 65),
      departed_at: isoEta(-(rnd() * 24 + 2)),
      stage: pickStage(status, progress),
    });
  }
  return shipments;
}

function pickStage(status, progress) {
  if (progress <= 0.02) return 'Loading';
  if (progress <= 0.08) return 'Departure';
  if (progress < 0.9) return 'In Transit';
  if (progress < 0.97) return 'Arrival';
  if (progress < 1.0) return 'Unloading';
  return 'Completed';
}

export function generateEvents(shipments) {
  seed = 21;
  const events = [];
  const types = [
    { type: 'Delayed Shipment', icon: 'Clock' },
    { type: 'Route Blocked', icon: 'Warning' },
    { type: 'Contractor Delay', icon: 'Truck' },
    { type: 'Inventory Risk', icon: 'Package' },
  ];
  const severities = ['high', 'medium', 'low'];
  const owners = ['Ops Manager', 'Fleet Lead', 'Rail Ops', 'Warehouse', 'Procurement'];
  for (let i = 0; i < 8; i++) {
    const t = types[i % types.length];
    const shp = shipments[Math.floor(rnd() * shipments.length)];
    events.push({
      id: `EVT-${pad(i + 1, 3)}`,
      type: t.type,
      icon: t.icon,
      severity: severities[Math.floor(rnd() * (i < 3 ? 1 : 3))],
      owner: owners[Math.floor(rnd() * owners.length)],
      eta_impact_h: Math.floor(2 + rnd() * 18),
      shipment_id: shp.id,
      location: `${shp.origin_city} → ${shp.dest_city}`,
      created_at: isoEta(-(rnd() * 6)),
      description: descriptionFor(t.type, shp),
    });
  }
  return events;
}

function descriptionFor(type, shp) {
  switch (type) {
    case 'Delayed Shipment':
      return `${shp.id} (${shp.material}) is behind schedule en-route to ${shp.dest_city}.`;
    case 'Route Blocked':
      return `Road closure reported on ${shp.origin_city} – ${shp.dest_city} corridor.`;
    case 'Contractor Delay':
      return `${shp.contractor} has reported a fleet shortage affecting ${shp.id}.`;
    case 'Inventory Risk':
      return `Buffer stock for ${shp.material} at ${shp.dest_city} below safety threshold.`;
    default:
      return 'Operational event flagged for review.';
  }
}

export function generateKPIs(shipments) {
  const active = shipments.filter(s => s.status === 'in_transit' || s.status === 'warning' || s.status === 'delayed');
  const trucks = shipments.filter(s => s.mode === 'road' && s.stage !== 'Completed').length;
  const wagons = shipments.filter(s => s.mode === 'rail' && s.stage !== 'Completed').length;
  const delayed = shipments.filter(s => s.status === 'delayed').length;
  const onTime = shipments.filter(s => s.status === 'on_time').length;
  return [
    { id: 'active', label: 'Active Shipments', value: active.length, trend: +4.2, icon: 'Path' },
    { id: 'trucks', label: 'Active Trucks', value: Math.min(50, trucks), trend: +1.8, icon: 'Truck' },
    { id: 'wagons', label: 'Active Wagons', value: Math.min(20, wagons), trend: -0.6, icon: 'Train' },
    { id: 'delayed', label: 'Delayed Shipments', value: delayed, trend: -2.1, icon: 'Clock' },
    { id: 'events', label: 'Critical Events', value: 8, trend: +1.0, icon: 'Warning' },
    { id: 'throughput', label: "Today's Throughput", value: '12,480 t', trend: +5.7, icon: 'Stack' },
    { id: 'eta', label: 'ETA Accuracy', value: '92.4%', trend: +0.8, icon: 'Target' },
    { id: 'otd', label: 'On-Time Delivery', value: `${Math.round((onTime / shipments.length) * 100)}%`, trend: +1.4, icon: 'CheckCircle' },
    { id: 'util', label: 'Fleet Utilization', value: '78.3%', trend: -0.9, icon: 'ChartLine' },
  ];
}

export const STATUS_COLOR = {
  on_time:   { hex: '#16A34A', label: 'On Time',    bg: 'bg-green-100',  text: 'text-green-800',  border: 'border-green-300' },
  warning:   { hex: '#D97706', label: 'Warning',    bg: 'bg-amber-100',  text: 'text-amber-800',  border: 'border-amber-300' },
  delayed:   { hex: '#DC2626', label: 'Delayed',    bg: 'bg-red-100',    text: 'text-red-800',    border: 'border-red-300' },
  in_transit:{ hex: '#2563EB', label: 'In Transit', bg: 'bg-blue-100',   text: 'text-blue-800',   border: 'border-blue-300' },
};

export const TIMELINE_STAGES = ['Loading', 'Departure', 'In Transit', 'Arrival', 'Unloading', 'Completed'];
