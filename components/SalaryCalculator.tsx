'use client';

import { useEffect, useState } from 'react';

type Lang = 'sq' | 'en' | 'de' | 'tr';

export default function SalaryCalculator({ lang = 'sq' }: { lang?: Lang }) {
  const [height, setHeight] = useState(1200);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'zz-calc-height' && typeof e.data.height === 'number') {
        setHeight(e.data.height);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <iframe
      src={`/kalkulatori-pagave.html?lang=${lang === 'tr' ? 'en' : lang}`}
      title="Kalkulatori i Pagave | ZEROZERO ACCOUNTING"
      style={{ width: '100%', height, border: 0, display: 'block' }}
      scrolling="no"
      allow="web-share; clipboard-write"
    />
  );
}
