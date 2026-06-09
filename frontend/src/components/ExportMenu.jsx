import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { DownloadSimple, Table, Warning, ChartBar } from '@phosphor-icons/react';
import { useApp } from '@/context/AppContext';
import { toCSV, downloadCSV, SHIPMENT_COLUMNS, EVENT_COLUMNS, KPI_COLUMNS } from '@/lib/csv';
import { toast } from 'sonner';

export const ExportMenu = ({ shipments, events, kpis }) => {
  const { t, roleDef } = useApp();

  const handleExport = (kind) => {
    if (!roleDef.can_export.includes(kind)) {
      toast.error(t('events.action_blocked'));
      return;
    }
    let csv = '';
    let filename = '';
    if (kind === 'shipments') {
      csv = toCSV(shipments, SHIPMENT_COLUMNS);
      filename = `shipments_${Date.now()}.csv`;
    } else if (kind === 'events') {
      csv = toCSV(events, EVENT_COLUMNS);
      filename = `critical_events_${Date.now()}.csv`;
    } else if (kind === 'kpis') {
      csv = toCSV(kpis, KPI_COLUMNS);
      filename = `kpis_${Date.now()}.csv`;
    }
    downloadCSV(filename, csv);
    toast.success(`${t('export.success')}: ${filename}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          data-testid="export-menu-trigger"
          variant="outline"
          size="sm"
          className="h-9 border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          <DownloadSimple size={14} className="mr-1.5" />
          {t('header.export_label')}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
          {t('header.export_label')}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          data-testid="export-shipments"
          disabled={!roleDef.can_export.includes('shipments')}
          onClick={() => handleExport('shipments')}
          className="gap-2"
        >
          <Table size={14} className="text-blue-700" />
          <div className="flex flex-col leading-tight">
            <span className="text-[13px]">{t('export.shipments')}</span>
            <span className="text-[10px] text-slate-500">{shipments.length} rows</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="export-events"
          disabled={!roleDef.can_export.includes('events')}
          onClick={() => handleExport('events')}
          className="gap-2"
        >
          <Warning size={14} className="text-amber-600" />
          <div className="flex flex-col leading-tight">
            <span className="text-[13px]">{t('export.events')}</span>
            <span className="text-[10px] text-slate-500">{events.length} rows</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="export-kpis"
          disabled={!roleDef.can_export.includes('kpis')}
          onClick={() => handleExport('kpis')}
          className="gap-2"
        >
          <ChartBar size={14} className="text-green-700" />
          <div className="flex flex-col leading-tight">
            <span className="text-[13px]">{t('export.kpis')}</span>
            <span className="text-[10px] text-slate-500">{kpis.length} rows</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ExportMenu;
