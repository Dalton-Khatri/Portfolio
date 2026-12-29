import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * Full-screen loading splash for The Emerald Archive.
 * - Preloads your most important images so the first pages appear smoothly.
 * - Shows once per browser session (not again when you move between pages).
 * - Never blocks for long: minimum 1.2s, gives up waiting after 5s.
 *
 * Usage: render <Preloader /> once, at the top of App.tsx.
 */

// Images worth waiting for. Missing or failed files are simply skipped.
const CRITICAL_IMAGES = [
  '/assets/pp.png',
  '/assets/KUCC.png',
  '/assets/Lucid.png',
  '/assets/IDS.jpeg',
  '/assets/E-Badapatra.png',
];

const MESSAGES = [
  'Waking up the servers...',
  'Compiling good vibes...',
  'Brewing some chiya...',
  'Polishing the pixels...',
  'Almost there...',
];

const MIN_MS = 1200;
const MAX_MS = 5000;
const STORAGE_KEY = 'ea-preloaded';

function alreadyShown() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Preloader() {
  const [visible, setVisible] = useState(() => !alreadyShown());
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    let done = 0;
    const total = CRITICAL_IMAGES.length;
    const start = Date.now();

    const finish = () => {
      if (cancelled) return;
      const wait = Math.max(0, MIN_MS - (Date.now() - start));
      window.setTimeout(() => {
        if (cancelled) return;
        setProgress(100);
        window.setTimeout(() => {
          if (cancelled) return;
          try {
            sessionStorage.setItem(STORAGE_KEY, '1');
          } catch {
            /* storage blocked, that's fine */
          }
          setVisible(false);
        }, 350);
      }, wait);
    };

    const tick = () => {
      done += 1;
      if (cancelled) return;
      setProgress(Math.min(95, Math.round((done / total) * 95)));
      if (done >= total) finish();
    };

    CRITICAL_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = tick;
      img.onerror = tick; // a missing image must never get us stuck
      img.src = src;
    });

    const giveUp = window.setTimeout(finish, MAX_MS);
    const rotate = window.setInterval(
      () => setMsgIndex((i) => (i + 1) % MESSAGES.length),
      900
    );

    return () => {
      cancelled = true;
      window.clearTimeout(giveUp);
      window.clearInterval(rotate);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background text-on-surface"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          role="status"
          aria-live="polite"
          aria-label="Loading"
        >
          {/* soft glow behind the logo */}
          <div className="absolute w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="relative w-32 h-32 flex items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary/15 border-t-primary"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-3 rounded-full border border-primary/10 border-b-primary/60"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
            />
            {imgFailed ? (
              <span className="font-headline text-3xl font-extrabold tracking-tighter text-primary">
                DK
              </span>
            ) : (
              <img
                src="/assets/pp.png"
                alt="Dalton Khatri"
                onError={() => setImgFailed(true)}
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] rounded-full object-cover"
              />
            )}
          </div>

          <h1 className="relative mt-8 font-headline text-xl font-bold tracking-tight">
            Dalton Khatri
          </h1>

          <div className="relative mt-6 w-56">
            <div className="h-1 w-full rounded-full bg-surface-high overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
              <AnimatePresence mode="wait">
                <motion.span
                  key={msgIndex}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {MESSAGES[msgIndex]}
                </motion.span>
              </AnimatePresence>
              <span className="tabular-nums text-primary">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}