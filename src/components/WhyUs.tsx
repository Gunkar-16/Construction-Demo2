import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const features = [
  { icon: '🛡', title: 'Licensed & Fully Insured', desc: 'Alberta contractor license #A-1208. $5M liability coverage on every single project.' },
  { icon: '💰', title: 'Transparent Pricing', desc: 'Detailed itemized quotes with zero hidden fees and no change-order surprises.' },
  { icon: '⚡', title: 'On-Time Delivery', desc: '94% of our projects finish on or before the scheduled completion date.' },
  { icon: '👷', title: 'Experienced Team', desc: 'Average 12 years experience per tradesperson. Always in-house, never subcontracted.' },
  { icon: '♻', title: 'Sustainable Builds', desc: 'Green-certified materials and active waste-diversion programs on every site.' },
  { icon: '📱', title: 'Client Dashboard', desc: 'Real-time project updates, daily photos, and live budget tracking via your portal.' },
]

export default function WhyUs() {
  return (
    <section className="sp" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <FadeUp><p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>Why Ironclad</p></FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-black leading-none mb-12 lg:mb-16" style={{ fontSize: 'clamp(32px,5vw,58px)', letterSpacing: '-1.5px', maxWidth: '560px' }}>
            The Standard Others <span className="gradient-text">Measure Against</span>
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(255,122,0,0.3)', background: 'rgba(255,255,255,0.05)' }}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '32px', transition: 'all 0.3s' }}
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold mb-2.5" style={{ fontSize: '16px' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.55)' }}>{f.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}