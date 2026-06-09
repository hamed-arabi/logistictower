import * as XLSX from 'xlsx';
import { SHIPMENT_COLUMNS, EVENT_COLUMNS, KPI_COLUMNS } from '@/lib/csv';

function rowsForSheet(rows, columns) {
  return rows.map((r) => {
    const o = {};
    columns.forEach((c) => {
      o[c.label] = typeof c.get === 'function' ? c.get(r) : r[c.key];
    });
    return o;
  });
}

export function exportWorkbook(filename, { shipments, events, kpis }) {
  const wb = XLSX.utils.book_new();

  const shipmentsRows = rowsForSheet(shipments, SHIPMENT_COLUMNS);
  const wsShipments = XLSX.utils.json_to_sheet(shipmentsRows, {
    header: SHIPMENT_COLUMNS.map((c) => c.label),
  });
  // Auto-size-ish columns
  wsShipments['!cols'] = SHIPMENT_COLUMNS.map((c) => ({ wch: Math.min(28, Math.max(10, c.label.length + 4)) }));
  XLSX.utils.book_append_sheet(wb, wsShipments, 'Shipments');

  const eventRows = rowsForSheet(events, EVENT_COLUMNS);
  const wsEvents = XLSX.utils.json_to_sheet(eventRows, {
    header: EVENT_COLUMNS.map((c) => c.label),
  });
  wsEvents['!cols'] = EVENT_COLUMNS.map((c) => ({ wch: Math.min(40, Math.max(10, c.label.length + 4)) }));
  XLSX.utils.book_append_sheet(wb, wsEvents, 'Critical Events');

  const kpiRows = rowsForSheet(kpis, KPI_COLUMNS);
  const wsKpis = XLSX.utils.json_to_sheet(kpiRows, {
    header: KPI_COLUMNS.map((c) => c.label),
  });
  wsKpis['!cols'] = KPI_COLUMNS.map((c) => ({ wch: 22 }));
  XLSX.utils.book_append_sheet(wb, wsKpis, 'KPIs');

  XLSX.writeFile(wb, filename, { bookType: 'xlsx', compression: true });
}
