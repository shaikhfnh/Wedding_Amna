'use client';

import { useEffect, useRef, useState } from 'react';
import { startMs, endMs } from '../lib/event';
import { onceVisible } from '../lib/fx';

type Parts = { d: number; h: number; m: number; s: number };
type Left = Parts | 'now' | 'past' | null;
type Tone = 'ivory' | 'rose' | 'champagne' | 'wine';

function compute(): Left {
  const now = Date.now();
  if (now >= endMs) return 'past';
  if (now >= startMs) return 'now';
  const diff = startMs - now;
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff % 86_400_000) / 3_600_000),
    m: Math.floor((diff % 3_600_000) / 60_000),
    s: Math.floor((diff % 60_000) / 1000),
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Countdown: lace, roses and an outlined ribbon bow on a solid colour field (art in /public/countdown).
 *  Numbers are live text. `tone` switches the colourway; the lace and roses stay natural. */
export default function Countdown({ tone = 'ivory' }: { tone?: Tone }) {
  const [left, setLeft] = useState<Left>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    setLeft(compute());
    const id = setInterval(() => setLeft(compute()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    return onceVisible(el, () => el.classList.add('lcx--on'), 0.2);
  }, []);

  const p = left && left !== 'now' && left !== 'past' ? left : null;
  const units: [string, number][] = [['days', p ? p.d : 0], ['hours', p ? p.h : 0], ['minutes', p ? p.m : 0], ['seconds', p ? p.s : 0]];

  return (
    <>
      <section id="countdown" className={`lcx lcx--${tone}`} ref={root} aria-labelledby="lcx-h">
        <div className="lcx__mid">
          <h2 id="lcx-h" className="lcx__ttl">Until we gather</h2>
          {left === 'now' && <p className="lcx__msg">Alhamdulillah, the day is here.</p>}
          {left === 'past' && <p className="lcx__msg">Thank you for celebrating with us.</p>}
          {left !== 'now' && left !== 'past' && (
            <div className="lcx__row" role="timer" aria-label="Time until the wedding reception">
              {units.map(([lab, v]) => (
                <div className="lcx__u" key={lab}>
                  <b key={v}>{pad(v)}</b>
                  <span>{lab}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}