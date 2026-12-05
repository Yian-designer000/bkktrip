import { useEffect, useState } from 'react';

declare global { interface Window { __publicData?: unknown } }

// 讀取「已發布的公開資料」(public/trip-data.json)，再啟動原本完成的 App 畫面與功能
export default function App() {
  const [err, setErr] = useState('');
  useEffect(() => {
    (async () => {
      try {
        const r = await fetch('/trip-data.json', { cache: 'no-cache' });
        if (r.ok) window.__publicData = await r.json();
      } catch { /* 離線時由 service worker 提供快取，再不行就用內建預設資料 */ }
      if (document.getElementById('legacy-js')) return;
      const s = document.createElement('script');
      s.id = 'legacy-js';
      s.src = '/legacy.js';
      s.onerror = () => setErr('程式載入失敗，請檢查網路後重新整理');
      document.body.appendChild(s);
    })();
  }, []);
  return (
    <>
      <div id="app" />
      <nav id="nav" />
      {err && <div className="loaderr">{err}</div>}
    </>
  );
}
