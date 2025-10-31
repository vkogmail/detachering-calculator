"use client";
import { useMemo, useState } from 'react';
import styles from './page.module.css';
import { defaultConfig } from '../lib/config/defaultConfig';
import { Calculator } from '../components/Calculator';
import { ConfigPanel } from '../components/ConfigPanel';

export default function Page() {
  const [config, setConfig] = useState(defaultConfig);
  const [showConfig, setShowConfig] = useState<boolean>(
    typeof window !== 'undefined' && (new URLSearchParams(window.location.search).get('config') === '1')
  );

  const title = useMemo(() => 'Detachering vs ZZP — Calculator', []);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>{title}</h1>
        <div className={styles.headerRight}>
          <button className={styles.btn} onClick={() => setShowConfig(v => !v)}>
            {showConfig ? 'Sluit configuratie' : 'Open configuratie'}
          </button>
        </div>
      </header>
      {showConfig && (
        <section className={styles.panel}>
          <ConfigPanel config={config} onChange={setConfig} />
        </section>
      )}
      <section>
        <Calculator config={config} />
      </section>
      <footer className={styles.footer}>
        <small>
          Referenties: <a href="https://verloning.nl/nl/want-jij-verdient-meer?rate=10000&hours=160" target="_blank" rel="noreferrer">verloning.nl</a> · <a href="https://www.freep.nl/detachering#calc" target="_blank" rel="noreferrer">Freep Delance</a>
        </small>
      </footer>
    </main>
  );
}
