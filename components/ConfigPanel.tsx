"use client";
import styles from '../app/page.module.css';
import type { AppConfig, TaxBracket } from '../lib/config/types';

type Props = { config: AppConfig; onChange: (c: AppConfig) => void };

export function ConfigPanel({ config, onChange }: Props) {
  const locale = config.meta.numberFormat.locale;

  const set = (path: (c: AppConfig) => void) => {
    const clone: AppConfig = JSON.parse(JSON.stringify(config));
    path(clone);
    onChange(clone);
  };

  const addBracket = (which: 'zzp' | 'verloning') => set(c => {
    (c as any)[which].taxBrackets.push({ upTo: null, rate: 0 });
  });

  const exportJSON = () => {
    const data = JSON.stringify(config, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'calculator-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <h3>Algemeen</h3>
        <div className={styles.row}>
          <div className={styles.col}>
            <label className={styles.label}>Belastingjaar</label>
            <input className={styles.input} type="number" value={config.meta.taxYear} onChange={e => set(c => { c.meta.taxYear = Number(e.target.value)||config.meta.taxYear; })} />
          </div>
          <div className={styles.col}>
            <label className={styles.label}>Locale</label>
            <input className={styles.input} value={config.meta.numberFormat.locale} onChange={e => set(c => { c.meta.numberFormat.locale = e.target.value; })} />
          </div>
        </div>
        <button className={styles.btn} onClick={exportJSON}>Exporteer JSON</button>
      </div>

      <div className={styles.card}>
        <h3>ZZP</h3>
        <div className={styles.row}>
          <div className={styles.col}>
            <label className={styles.label}>Weeks/jaar (default)</label>
            <input className={styles.input} type="number" value={config.zzp.defaultWeeksPerYear} onChange={e => set(c => { c.zzp.defaultWeeksPerYear = Number(e.target.value)||c.zzp.defaultWeeksPerYear; })} />
          </div>
          <div className={styles.col}>
            <label className={styles.label}>Uren/week (default)</label>
            <input className={styles.input} type="number" value={config.zzp.defaultHoursPerWeek} onChange={e => set(c => { c.zzp.defaultHoursPerWeek = Number(e.target.value)||c.zzp.defaultHoursPerWeek; })} />
          </div>
        </div>
        <div className={styles.col}>
          <label className={styles.label}>Fee (%)</label>
          <input className={styles.input} type="number" step={0.01} value={config.zzp.feePercent} onChange={e => set(c => { c.zzp.feePercent = Number(e.target.value)||0; })} />
        </div>
        <h4>Belasting schijven</h4>
        {config.zzp.taxBrackets.map((b, i) => (
          <div key={i} className={styles.row}>
            <input className={styles.input} placeholder="Tot (€) of leeg" value={b.upTo ?? ''} onChange={e => set(c => {
              const val = e.target.value === '' ? null : Number(e.target.value);
              (c.zzp.taxBrackets[i] as TaxBracket).upTo = (val as any);
            })} />
            <input className={styles.input} placeholder="Tarief" value={b.rate} onChange={e => set(c => { c.zzp.taxBrackets[i].rate = Number(e.target.value)||0; })} />
          </div>
        ))}
        <button className={styles.btn} onClick={() => addBracket('zzp')}>+ Schijf</button>
      </div>

      <div className={styles.card}>
        <h3>Verloning-stijl</h3>
        <div className={styles.col}>
          <label className={styles.label}>Fee (%)</label>
          <input className={styles.input} type="number" step={0.01} value={config.verloning.feePercent} onChange={e => set(c => { c.verloning.feePercent = Number(e.target.value)||0; })} />
        </div>
        <div className={styles.row}>
          <div className={styles.col}>
            <label className={styles.label}>Sociale lasten (%)</label>
            <input className={styles.input} type="number" step={0.01} value={config.verloning.employerSide.socialSecurityPercent} onChange={e => set(c => { c.verloning.employerSide.socialSecurityPercent = Number(e.target.value)||0; })} />
          </div>
          <div className={styles.col}>
            <label className={styles.label}>Pensioen werkgever (%)</label>
            <input className={styles.input} type="number" step={0.01} value={config.verloning.employerSide.pension.employerPercent} onChange={e => set(c => { c.verloning.employerSide.pension.employerPercent = Number(e.target.value)||0; })} />
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.col}>
            <label className={styles.label}>Pensioen franchise (€)</label>
            <input className={styles.input} type="number" value={config.verloning.employerSide.pension.franchise} onChange={e => set(c => { c.verloning.employerSide.pension.franchise = Number(e.target.value)||0; })} />
          </div>
          <div className={styles.col}>
            <label className={styles.label}>Pensioen werknemer (%)</label>
            <input className={styles.input} type="number" step={0.01} value={config.verloning.employerSide.pension.employeePercent} onChange={e => set(c => { c.verloning.employerSide.pension.employeePercent = Number(e.target.value)||0; })} />
          </div>
        </div>
        <h4>Belasting schijven</h4>
        {config.verloning.taxBrackets.map((b, i) => (
          <div key={i} className={styles.row}>
            <input className={styles.input} placeholder="Tot (€) of leeg" value={b.upTo ?? ''} onChange={e => set(c => {
              const val = e.target.value === '' ? null : Number(e.target.value);
              (c.verloning.taxBrackets[i] as TaxBracket).upTo = (val as any);
            })} />
            <input className={styles.input} placeholder="Tarief" value={b.rate} onChange={e => set(c => { c.verloning.taxBrackets[i].rate = Number(e.target.value)||0; })} />
          </div>
        ))}
        <button className={styles.btn} onClick={() => addBracket('verloning')}>+ Schijf</button>
      </div>
    </div>
  );
}
