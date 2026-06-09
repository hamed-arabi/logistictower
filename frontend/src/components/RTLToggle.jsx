import { Button } from '@/components/ui/button';
import { TextAa, ArrowsHorizontal } from '@phosphor-icons/react';
import { useApp } from '@/context/AppContext';

export const RTLToggle = () => {
  const { lang, rtl, setRtl, t } = useApp();
  if (lang !== 'fa') return null;
  return (
    <Button
      data-testid="rtl-toggle"
      variant="outline"
      size="sm"
      onClick={() => setRtl(!rtl)}
      aria-pressed={rtl}
      className={[
        'h-9 border-slate-200 hover:bg-slate-50 gap-1.5',
        rtl ? 'bg-blue-50 text-blue-800 border-blue-200' : 'text-slate-700',
      ].join(' ')}
      title={rtl ? 'Disable RTL layout' : 'Enable RTL layout'}
    >
      <ArrowsHorizontal size={14} weight={rtl ? 'fill' : 'regular'} />
      <span className="font-mono text-[11px] uppercase tracking-wider">{rtl ? 'RTL' : 'LTR'}</span>
    </Button>
  );
};

export default RTLToggle;
