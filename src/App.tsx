/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [dlHref, setDlHref] = useState('/download-sindhu.html');

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data && e.data.type === 'sindhu-ready') {
        setSceneReady(true);
      }
    };
    window.addEventListener('message', onMsg);
    const t = window.setTimeout(() => setSceneReady(true), 12000);
    return () => {
      window.removeEventListener('message', onMsg);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    let alive = true;
    let objUrl = '';
    const staticUrl = '/assets/aistudio/sindhu-full-game_681f7971.html?v=sindhughat118';
    (async () => {
      try {
        const head = await fetch('/download-sindhu.html', { method: 'HEAD' });
        const cd = head.headers.get('content-disposition') || '';
        if (head.ok && /attachment/i.test(cd)) return;
        const res = await fetch(staticUrl, { cache: 'no-cache' });
        if (!res.ok || !alive) return;
        const buf = await res.arrayBuffer();
        if (!alive) return;
        objUrl = URL.createObjectURL(new Blob([buf], { type: 'application/octet-stream' }));
        setDlHref(objUrl);
      } catch {
        if (alive) setDlHref(staticUrl);
      }
    })();
    return () => {
      alive = false;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  }, []);

  return (
    <main className="fixed inset-0 w-full h-full overflow-hidden bg-[#120d08]">
      {!sceneReady && (
        <div className="pointer-events-auto absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#120d08] px-6 text-center gap-4">
          <h1 className="text-xl font-bold tracking-[0.14em] text-[#f8e1b0]">
            Sindhu: Dawn of the Bronze Prince
          </h1>
          <p className="text-sm text-[#e0cfb4]/80 max-w-xs">
            Loading 3D Indus Valley Village...
          </p>
          <a
            href={dlHref}
            download="sindhu-full-game.html"
            className="inline-block px-4 py-2 border border-[#d4a359]/50 text-xs font-medium text-[#f0dec2] hover:border-[#f4c563] hover:text-[#f4c563] cursor-pointer"
          >
            Download Full HTML (.html)
          </a>
        </div>
      )}
      <iframe
        src="/assets/aistudio/sindhu-full-game_681f7971.html?v=sindhughat118"
        title="Sindhu: Dawn of the Bronze Prince"
        allow="fullscreen; autoplay; web-share"
        className="w-full h-full border-0 block"
      />
    </main>
  );
}
