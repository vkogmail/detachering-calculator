export type TaxBracket = { upTo: number | null; rate: number };

export type TaxCreditConfig =
  | { mode: 'off' }
  | { mode: 'table'; params: Record<string, number> }
  | { mode: 'formula'; formula: string };

export type ZZPConfig = {
  defaultWeeksPerYear: number;
  defaultHoursPerWeek: number;
  feePercent: number; // over omzet
  taxBrackets: TaxBracket[];
  selfEmployedDeduction: { enabled: boolean; amount: number };
  mkbProfitExemption: { enabled: boolean; rate: number };
  applyGeneralTaxCredit: { enabled: boolean };
  generalTaxCredit: TaxCreditConfig;
  applyLaborTaxCredit: { enabled: boolean };
  laborTaxCredit: TaxCreditConfig;
};

export type VerloningConfig = {
  feePercent: number; // over factuurbedrag
  toggleDefaults: {
    loonheffingskorting: boolean;
    vakantiegeldPercent: number;
    vakantiedagenPercent: number;
    flexibelSparenPercent: number;
    factoringPercent: number;
    aovPlan: string;
  };
  employerSide: {
    socialSecurityPercent: number;
    pension: {
      enabled: boolean;
      franchise: number;
      employerPercent: number;
      employeePercent: number;
    };
  };
  aovPlans: { id: string; label: string; annualCost: number }[];
  taxBrackets: TaxBracket[];
  applyGeneralTaxCredit: { enabled: boolean };
  generalTaxCredit: TaxCreditConfig;
  applyLaborTaxCredit: { enabled: boolean };
  laborTaxCredit: TaxCreditConfig;
};

export type MetaConfig = {
  country: 'NL';
  taxYear: number;
  currency: 'EUR';
  numberFormat: { locale: string; decimals: number };
};

export type AppConfig = {
  meta: MetaConfig;
  zzp: ZZPConfig;
  verloning: VerloningConfig;
};
