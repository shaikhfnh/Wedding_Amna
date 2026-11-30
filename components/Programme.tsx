'use client';

import { event, events, fullNames, type Ev } from '../lib/event';

function Row({ e, main }: { e: Ev; main: boolean }) {
  const month = e.displayMonthYear.split(',')[0].trim();
  return (
    <li className={`pg__row ${main ? 'pg__row--main' : ''}`}>
      <p className="pg__no" aria-hidden="true"><b>{e.displayDate}</b><span>{month.slice(0, 3)}</span></p>
      <div className="pg__txt">
        <h3 className="pg__name">{e.key === 'nikah' ? 'Nikah' : 'Reception'}</h3>
        <p className="pg__when">{e.displayDay} &middot; {e.displayTime}</p>
        <p className="pg__venue">{e.line1.replace(/,$/, '')}, {e.line2.replace(/\.$/, '')}</p>
      </div>
    </li>
  );
}

/** The two days of the celebration, in order: Nikah, then the Reception (the main event). */
export default function Programme() {
  return (
    <section id="days" className="pg" aria-labelledby="pg-h">
      <div className="rv pg__in">
        <h2 id="pg-h" className="pg__title">Join us</h2>
        <p className="pg__lede">{fullNames} invite you to celebrate their wedding.</p>
        <ol className="pg__list">
          <Row e={events[0]} main={false} />
          <Row e={events[1]} main />
        </ol>
        <p className="sr-only">{event.tzLabel}</p>
      </div>
    </section>
  );
}