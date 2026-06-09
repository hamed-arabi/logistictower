import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { DownloadSimple, Table, Warning, ChartBar, FileXls } from '@phosphor-icons/react';
import { useApp } from '@/context/AppContext';
import { toCSV, downloadCSV, SHIPMENT_COLUMNS, EVENT_COLUMNS, KPI_COLUMNS } from '@/lib/csv';
import { exportWorkbook } from '@/lib/xlsx';
import { toast } from 'sonner';

export const ExportMenu = ({ shipments, events, kpis }) => {
  const { t, roleDef } = useApp();

  const handleExport = (kind) => {
    if (!roleDef.can_export.includes(kind)) {
      toast.error(t('events.action_blocked'));
      return;
    }
    if (kind === 'shipments') {
      const f = `shipments_${Date.now()}.csv`;
      downloadCSV(f, toCSV(shipments, SHIPMENT_COLUMNS));
      toast.success(`${t('export.success')}: ${f}`);
    } else if (kind === 'events') {
      const f = `critical_events_${Date.now()}.csv`;
      downloadCSV(f, toCSV(events, EVENT_COLUMNS));
      toast.success(`${t('export.success')}: ${f}`);
    } else if (kind === 'kpis') {
      const f = `kpis_${Date.now()}.csv`;
      downloadCSV(f, toCSV(kpis, KPI_COLUMNS));
      toast.success(`${t('export.success')}: ${f}`);
    } else if (kind === 'workbook') {
      const f = `logistics_control_tower_${Date.now()}.xlsx`;
      exportWorkbook(f, { shipments, events, kpis });
      toast.success(`${t('export.success')}: ${f}`);
    }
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
      <DropdownMenuContent align="end" className="w-60">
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
        <DropdownMenuSeparator />
        <DropdownMenuItem
          data-testid="export-workbook"
          disabled={!roleDef.can_export.includes('workbook')}
          onClick={() => handleExport('workbook')}
          className="gap-2"
        >
          <FileXls size={14} className="text-emerald-700" />
          <div className="flex flex-col leading-tight">
            <span className="text-[13px] font-medium">{t('export.workbook')}</span>
            <span className="text-[10px] text-slate-500">{t('export.workbook_desc')}</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ExportMenu;
