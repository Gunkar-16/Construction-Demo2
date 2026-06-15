import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const team = [
  { name: 'Marcus Fielding', role: 'Founder & CEO', exp: '22 yrs', color: '#1a1208' },
  { name: 'Priya Nair', role: 'Head of Projects', exp: '15 yrs', color: '#0d1a0f' },
  { name: 'Tyler Johansson', role: 'Lead Architect', exp: '18 yrs', color: '#0a0f1a' },
  { name: 'Fatima Al-Rashid', role: 'Client Relations', exp: '10 yrs', color: '#1a0a0f' },
]

function initials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
}

export default function Team() {
  return (
    <section
      id="team"
      className="section-padding"
      style={{ background: '#080A0C' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1100px' }}>
        <FadeUp>
          <p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>
            Our People
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-black leading-none mb-16"
            style={{ fontSize: 'clamp(36px,5vw,60px)', letterSpacing: '-1.5px' }}
          >
            The Hands Behind <span className="gradient-text">the Work</span>
          </h2>
        </FadeUp>

        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
        >
          {team.map((member, i) => (
            <FadeUp key={member.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div
                  className="flex items-center justify-center font-black"
                  style={{
                    height: '200px',
                    background: member.color,
                    fontSize: '48px',
                    color: 'rgba(255,255,255,0.12)',
                    fontFamily: 'Playfair Display, serif',
                    letterSpacing: '-2px',
                  }}
                >
                  {initials(member.name)}
                </div>
                <div
                  style={{
                    padding: '24px',
                    background: 'rgba(255,255,255,0.025)',
                  }}
                >
                  <div className="font-bold mb-1" style={{ fontSize: '15px' }}>{member.name}</div>
                  <div className="font-semibold" style={{ fontSize: '12px', color: '#FF7A00' }}>
                    {member.role}
                  </div>
                  <div
                    className="text-xs font-medium mt-2"
                    style={{ color: 'rgba(240,237,232,0.35)' }}
                  >
                    {member.exp} experience
                  </div>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
