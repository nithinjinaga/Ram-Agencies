import { useInView } from '../hooks/useInView'
import kitchenImg from '../assets/kitchen-buffet.jpg.jpeg'
import '../styles/services.css'

const PRACTICE = [
  {
    n: '01',
    title: 'Industrial kitchen build-outs',
    deck: 'End-to-end design, procurement, and installation of high-throughput cooking infrastructure, sized for the volumes a campus actually serves.',
    meta: ['Design', 'Procurement', 'Install'],
  },
  {
    n: '02',
    title: 'Central production',
    deck: 'A single, well-run production unit consolidates cooking, control, and accountability, and reaches volumes a distributed model never could.',
    meta: ['Operations', 'Throughput'],
  },
  {
    n: '03',
    title: 'Facility management',
    deck: 'Day-to-day stewardship of the kitchen and the people who work in it: staffing, supply, sanitation, audit trails. Quietly running.',
    meta: ['Staffing', 'Supply', 'Compliance'],
  },
  {
    n: '04',
    title: 'Equipment maintenance',
    deck: 'A maintenance practice rather than a callout list. Preventive cycles, parts continuity, and recovery times measured in hours, not days.',
    meta: ['Preventive', 'Recovery'],
  },
  {
    n: '05',
    title: 'Cafeteria programmes',
    deck: 'Turnkey food programmes for corporate campuses, IT parks, and institutions, concept through service, with menus that earn return diners.',
    meta: ['Corporate', 'Turnkey'],
  },
  {
    n: '06',
    title: 'Hygiene & safety',
    deck: 'FSSAI certified. Every kitchen we run meets food safety standards as a matter of routine, not exception.',
    meta: ['FSSAI'],
  },
]

export default function Services() {
  const [headerRef, headerIn] = useInView({ threshold: 0.35 })

  return (
    <section className="services-section" id="services">
      <div className="container">
        <header
          ref={headerRef}
          className={`services-header ${headerIn ? 'in-view' : ''}`}
        >
          <div className="services-header-text">
            <h2 className={`services-title reveal ${headerIn ? 'in-view' : ''}`}>
              <span className="line"><span style={{ '--i': 0 }}>A practice in cooking</span></span>
              <span className="line"><span style={{ '--i': 1 }}>at <em>industrial</em> scale.</span></span>
            </h2>

            <p className={`services-deck fade-up ${headerIn ? 'in-view' : ''}`}>
              Six disciplines, one shop floor. We design, build, and run the rooms where ten thousand
              meals leave the line every day, for institutions that treat food as part of their craft.
            </p>
          </div>

          <div className={`services-header-img fade-up ${headerIn ? 'in-view' : ''}`}>
            <img
              src={kitchenImg}
              alt="Industrial kitchen buffet line"
              className="services-header-photo"
              width="800"
              height="420"
              loading="lazy"
              decoding="async"
            />
          </div>
        </header>

        <ol className="services-list" role="list">
          {PRACTICE.map((row) => (
            <ServiceRow key={row.n} {...row} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function ServiceRow({ n, title, deck, meta }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  return (
    <li
      ref={ref}
      className={`service-row fade-up ${inView ? 'in-view' : ''}`}
    >
      <span className="service-row-num">{n}</span>
      <div className="service-row-body">
        <h3 className="service-row-title">{title}</h3>
        <p className="service-row-deck">{deck}</p>
      </div>
      <ul className="service-row-meta" role="list">
        {meta.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <span className="service-row-rule" aria-hidden />
    </li>
  )
}
