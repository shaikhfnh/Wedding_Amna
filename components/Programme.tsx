'use client';

import { event, events, type Ev } from '../lib/event';

function Day({ e, main }: { e: Ev; main: boolean }) {
  const month = e.displayMonthYear.split(',')[0].trim();
  const year = e.displayMonthYear.split(',')[1]?.trim();
  return (
    <article className={`pg__day ${main ? 'pg__day--main' : ''}`} aria-labelledby={`pg-${e.key}`}>
      <p className="pg__kind">{main ? 'The main celebration' : 'Before the celebration'}</p>
      <h3 id={`pg-${e.key}`} className="pg__name">{e.key === 'nikah' ? 'The Nikah' : 'The Reception'}</h3>
      <p className="pg__no">{e.displayDate}<span>{month}</span></p>
      <p className="pg__date">{e.displayDay}, {e.displayDate} {month} {year}</p>
      <p className="pg__time">{e.displayTime} {event.tzLabel}</p>
      <p className="pg__venue"><b>{e.line1.replace(/,$/, '')}</b><br />{e.line2.replace(/\.$/, '')}</p>
      <a className="pg__go" href={e.mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
    </article>
  );
}

/** The two days of the celebration, in order: Nikah, then the Reception (the main event). */
export default function Programme() {
  return (
    <section id="days" className="pg" aria-labelledby="pg-h">
      <div className="rv pg__in">
        <h2 id="pg-h" className="pg__title">Two blessed days</h2>
        <div className="pg__line">
          <Day e={events[0]} main={false} />
          <Day e={events[1]} main />
        </div>
      </div>
    </section>
  );
}
