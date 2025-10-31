import { AppConfig } from './types';

export const defaultConfig: AppConfig = {
  meta: {
    country: 'NL',
    taxYear: 2025,
    currency: 'EUR',
    numberFormat: { locale: 'nl-NL', decimals: 2 }
  },
  zzp: {
    defaultWeeksPerYear: 46,
    defaultHoursPerWeek: 40,
    feePercent: 0.05,
    taxBrackets: [
      { upTo: 38441, rate: 0.3582 },
      { upTo: 76817, rate: 0.3748 },
      { upTo: null, rate: 0.495 }
    ],
    selfEmployedDeduction: { enabled: true, amount: 2470 },
    mkbProfitExemption: { enabled: true, rate: 0.127 },
    applyGeneralTaxCredit: { enabled: true },
    generalTaxCredit: { mode: 'off' },
    applyLaborTaxCredit: { enabled: true },
    laborTaxCredit: { mode: 'off' }
  },
  verloning: {
    feePercent: 0.125,
    toggleDefaults: {
      loonheffingskorting: true,
      vakantiegeldPercent: 0.08,
      vakantiedagenPercent: 0.10,
      flexibelSparenPercent: 0.0,
      factoringPercent: 0.06,
      aovPlan: 'none'
    },
    employerSide: {
      socialSecurityPercent: 0.18,
      pension: {
        enabled: true,
        franchise: 18475,
        employerPercent: 0.16,
        employeePercent: 0.0
      }
    },
    aovPlans: [
      { id: 'none', label: 'Geen', annualCost: 0 },
      { id: 'placeholder', label: 'AOV (aanpasbaar)', annualCost: 0 }
    ],
    taxBrackets: [
      { upTo: 38441, rate: 0.3582 },
      { upTo: 76817, rate: 0.3748 },
      { upTo: null, rate: 0.495 }
    ],
    applyGeneralTaxCredit: { enabled: true },
    generalTaxCredit: { mode: 'off' },
    applyLaborTaxCredit: { enabled: true },
    laborTaxCredit: { mode: 'off' }
  }
};
