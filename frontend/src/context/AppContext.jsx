import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import { TRANSLATIONS } from '@/i18n/translations';

const AppContext = createContext(null);

export const ROLES = {
  ops_lead: {
    key: 'ops_lead',
    hidden_nav: [],
    can_act_on: ['Delayed Shipment', 'Route Blocked', 'Contractor Delay', 'Inventory Risk'],
    can_export: ['shipments', 'events', 'kpis', 'workbook'],
  },
  fleet_manager: {
    key: 'fleet_manager',
    hidden_nav: ['inventory', 'analytics'],
    can_act_on: ['Delayed Shipment', 'Route Blocked', 'Contractor Delay'],
    can_export: ['shipments', 'events', 'workbook'],
  },
  procurement: {
    key: 'procurement',
    hidden_nav: ['road', 'rail', 'contractors'],
    can_act_on: ['Inventory Risk', 'Delayed Shipment'],
    can_export: ['shipments', 'kpis', 'workbook'],
  },
};

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
}

export const AppProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('lct_lang') || 'en');
  const [role, setRole] = useState(() => localStorage.getItem('lct_role') || 'ops_lead');
  const [rtl, setRtl] = useState(() => localStorage.getItem('lct_rtl') === '1');

  const setLangPersisted = useCallback((v) => {
    setLang(v);
    localStorage.setItem('lct_lang', v);
    if (v !== 'fa') {
      setRtl(false);
      localStorage.setItem('lct_rtl', '0');
    }
  }, []);
  const setRolePersisted = useCallback((v) => {
    setRole(v); localStorage.setItem('lct_role', v);
  }, []);
  const setRtlPersisted = useCallback((v) => {
    setRtl(!!v); localStorage.setItem('lct_rtl', v ? '1' : '0');
  }, []);

  // Sync <html dir="..."> so global CSS / radix portals also flip
  useEffect(() => {
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [rtl, lang]);

  const t = useCallback(
    (path, fallback) => {
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
      return resolvePath(dict, path) ?? resolvePath(TRANSLATIONS.en, path) ?? (fallback ?? path);
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang: setLangPersisted,
      role,
      roleDef: ROLES[role] || ROLES.ops_lead,
      setRole: setRolePersisted,
      rtl,
      setRtl: setRtlPersisted,
      t,
    }),
    [lang, role, rtl, t, setLangPersisted, setRolePersisted, setRtlPersisted]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
