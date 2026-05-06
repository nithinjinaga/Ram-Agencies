import gmrLogo from '../assets/partners/gmr-seeklogo.png'
import udipiLogo from '../assets/partners/udipi.png'
import udipiAaharLogo from '../assets/partners/udipi aahar.png'
import capitalandLogo from '../assets/partners/CapitaLand_Logo.svg.png'
import waverockLogo from '../assets/partners/waverock.png'
import prestigeLogo from '../assets/partners/Prestige_Group.png'
import '../styles/partners.css'

const PARTNERS = [
  { name: 'GMR', logo: gmrLogo },
  { name: 'Udipi', logo: udipiLogo },
  { name: 'Udipi Aahar', logo: udipiAaharLogo },
  { name: 'Capitaland', logo: capitalandLogo },
  { name: 'Waverock', logo: waverockLogo },
  { name: 'Prestige Group', logo: prestigeLogo },
]

export default function Partners() {
  const items = [...PARTNERS, ...PARTNERS, ...PARTNERS]

  return (
    <section className="partners-section">
      <div className="container">
        <div className="partners-head">
          <span className="partners-eyebrow">Our Partners</span>
          <span className="partners-count">ongoing</span>
        </div>
      </div>

      <div className="partners-marquee-wrapper">
        <div className="partners-marquee-track">
          {items.map(({ name, logo }, i) => (
            <div key={`${name}-${i}`} className="partners-marquee-item" aria-label={name}>
              <img
                src={logo}
                alt={name}
                className="partners-marquee-logo"
                width="220"
                height="64"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
