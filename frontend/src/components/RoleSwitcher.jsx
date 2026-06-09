import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { UserSwitch, Crown, Truck, Package, Check } from '@phosphor-icons/react';
import { useApp, ROLES } from '@/context/AppContext';

const ROLE_ICONS = {
  ops_lead: Crown,
  fleet_manager: Truck,
  procurement: Package,
};

export const RoleSwitcher = () => {
  const { role, setRole, t } = useApp();
  const CurrentIcon = ROLE_ICONS[role] || Crown;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          data-testid="role-switcher-trigger"
          variant="outline"
          size="sm"
          className="h-9 border-slate-200 text-slate-700 hover:bg-slate-50 gap-1.5"
        >
          <CurrentIcon size={14} weight="duotone" className="text-blue-700" />
          <span className="text-[12.5px] font-medium">{t(`roles.${role}`)}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
          {t('header.role_label')}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {Object.keys(ROLES).map((rKey) => {
          const Icon = ROLE_ICONS[rKey];
          const active = role === rKey;
          return (
            <DropdownMenuItem
              key={rKey}
              data-testid={`role-option-${rKey}`}
              onClick={() => setRole(rKey)}
              className="gap-3 py-2.5"
            >
              <Icon size={18} weight={active ? 'fill' : 'duotone'} className={active ? 'text-blue-700' : 'text-slate-500'} />
              <div className="flex-1 flex flex-col leading-tight">
                <span className="text-[13px] font-medium text-slate-900">{t(`roles.${rKey}`)}</span>
                <span className="text-[10.5px] text-slate-500">{t(`roles.${rKey}_desc`)}</span>
              </div>
              {active && <Check size={14} weight="bold" className="text-blue-700" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default RoleSwitcher;
