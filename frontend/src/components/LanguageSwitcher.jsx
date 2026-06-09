import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuRadioGroup, DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Translate, Check } from '@phosphor-icons/react';
import { useApp } from '@/context/AppContext';
import { LANGS } from '@/i18n/translations';

export const LanguageSwitcher = () => {
  const { lang, setLang, t } = useApp();
  const current = LANGS.find((l) => l.code === lang) || LANGS[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          data-testid="lang-switcher-trigger"
          variant="outline"
          size="sm"
          className="h-9 border-slate-200 text-slate-700 hover:bg-slate-50 font-mono uppercase tracking-wider text-[11px]"
        >
          <Translate size={14} className="mr-1.5" />
          {current.code}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuLabel className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
          {t('header.lang_label')}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={lang} onValueChange={setLang}>
          {LANGS.map((l) => (
            <DropdownMenuRadioItem
              key={l.code}
              value={l.code}
              data-testid={`lang-option-${l.code}`}
              className="text-[13px]"
            >
              {l.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
