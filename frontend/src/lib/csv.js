// Lightweight CSV exporter — Excel-compatible (UTF-8 BOM + quoted cells).
function csvEscape(val) {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function toCSV(rows, columns) {
  // columns: [{ key, label }, ...]
  const header = columns.map((c) => csvEscape(c.label)).join(',');
  const body = rows
    .map((r) => columns.map((c) => csvEscape(typeof c.get === 'function' ? c.get(r) : r[c.key])).join(','))
    .join('\n');
  return header + '\n' + body;
}

export function downloadCSV(filename, csvString) {
  // UTF-8 BOM so Excel/Numbers detect encoding and render Persian properly
  const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const SHIPMENT_COLUMNS = [
  { key: 'id', label: 'Shipment ID' },
  { key: 'material', label: 'Material' },
  { key: 'origin', label: 'Origin' },
  { key: 'origin_city', label: 'Origin City' },
  { key: 'destination', label: 'Destination' },
  { key: 'dest_city', label: 'Destination City' },
  { key: 'mode', label: 'Mode' },
  { key: 'status', label: 'Status' },
  { key: 'stage', label: 'Stage' },
  { key: 'contractor', label: 'Contractor' },
  { key: 'vehicle', label: 'Vehicle' },
  { key: 'driver', label: 'Driver' },
  { key: 'weight_t', label: 'Weight (t)' },
  { key: 'eta', label: 'ETA (ISO)' },
  { key: 'departed_at', label: 'Departed At (ISO)' },
  { key: 'progress', label: 'Progress', get: (r) => Math.round(r.progress * 100) + '%' },
];

export const EVENT_COLUMNS = [
  { key: 'id', label: 'Event ID' },
  { key: 'type', label: 'Type' },
  { key: 'severity', label: 'Severity' },
  { key: 'owner', label: 'Owner' },
  { key: 'eta_impact_h', label: 'ETA Impact (h)' },
  { key: 'shipment_id', label: 'Shipment' },
  { key: 'location', label: 'Location' },
  { key: 'description', label: 'Description' },
  { key: 'created_at', label: 'Created At (ISO)' },
];

export const KPI_COLUMNS = [
  { key: 'id', label: 'Metric ID' },
  { key: 'label', label: 'Label' },
  { key: 'value', label: 'Value' },
  { key: 'trend', label: 'Trend (%)' },
];
