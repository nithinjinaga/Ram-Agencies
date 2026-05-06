import { useInView } from '../hooks/useInView'
import plateImg from '../assets/plate.png'
import '../styles/facilities.css'

const METHOD = [
  {
    n: '01',
    chapter: 'The Floor',
    title: 'A single production unit, well-located.',
    body: 'Every cooking discipline runs on one shop floor. Sightlines stay short, accountability stays close, and quality control becomes a posture rather than a checklist.',
  },
  {
    n: '02',
    chapter: 'Cold Chain',
    title: 'Temperature, kept honest.',
    body: 'Storage, transport, and dispatch run a single cold chain. Ingredients meet the line in the same condition they left the supplier: measurable, traceable, and on time.',
  },
  {
    n: '03',
    chapter: 'Cuisines',
    title: 'Stations, not silos.',
    body: 'South Indian, North Indian, Continental: modular stations work in parallel without crossing each other. A diverse menu is the result of separation done well.',
  },
  {
    n: '04',
    chapter: 'Standards',
    title: 'Compliance, kept upstream.',
    body: 'Strict adherence to FSSAI hygiene guidelines, daily hygiene audits and fresh ingredient sourcing, no reuse policy for cooked food to ensure freshness.',
  },
]

export default function Facilities() {
  const [headerRef, headerIn] = useInView({ threshold: 0.3 })

  return (
    <section className="method-section" id="facilities">
      <div className="container">
        <header
          ref={headerRef}
          className={`method-header ${headerIn ? 'in-view' : ''}`}
        >
          <div className="method-title-row">
            <h2 className={`method-title reveal ${headerIn ? 'in-view' : ''}`}>
              <span className="line"><span style={{ '--i': 0 }}>A method,</span></span>
              <span className="line"><span style={{ '--i': 1 }}>not an <em>improvisation.</em></span></span>
            </h2>
            <div className="method-plate-wrap">
              <img
                src={plateImg}
                alt=""
                className="method-plate"
                aria-hidden
                width="290"
                height="290"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <p className="method-deck">
            Our kitchens are engineered environments. Every square foot is laid out
            for throughput, for safety, and for the quiet repetition that scale demands.
          </p>
        </header>

        <div className="method-list">
          {METHOD.map((item, i) => (
            <MethodEntry key={item.n} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MethodEntry({ n, chapter, title, body, index }) {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const align = index % 2 === 0 ? 'left' : 'right'
  return (
    <article
      ref={ref}
      className={`method-entry method-entry--${align} fade-up ${inView ? 'in-view' : ''}`}
    >
      <div className="method-entry-rail">
        <span className="method-entry-num">{n}</span>
        <span className="method-entry-chapter">{chapter}</span>
      </div>
      <div className="method-entry-body">
        <h3 className="method-entry-title">{title}</h3>
        <p className="method-entry-text">{body}</p>
      </div>
    </article>
  )
}
