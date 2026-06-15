import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const team = [
  {
    name: 'Marcus Fielding',
    role: 'Founder & CEO',
    exp: '22 yrs',
    img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80',
    bio: 'Former site superintendent turned founder. Built Ironclad from a two-person crew into Alberta\'s most trusted contractor.',
  },
  {
    name: 'Priya Nair',
    role: 'Head of Projects',
    exp: '15 yrs',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'PMP-certified and laser-focused on delivery. Priya has shepherded over 120 projects from groundbreaking to handover.',
  },
  {
    name: 'Tyler Johansson',
    role: 'Lead Architect',
    exp: '18 yrs',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'LEED-accredited designer who believes great buildings start with listening to how people actually live and work.',
  },
  {
    name: 'Fatima Al-Rashid',
    role: 'Client Relations',
    exp: '10 yrs',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    bio: 'Your dedicated point of contact from first call to final walkthrough. Fatima makes sure no question goes unanswered.',
  },
]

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
            className="font-black leading-none mb-14"
            style={{ fontSize: 'clamp(32px,5vw,60px)', letterSpacing: '-1.5px' }}
          >
            The Hands Behind <span className="gradient-text">the Work</span>
          </h2>
        </FadeUp>

        {/* 1 col mobile → 2 col sm → 4 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <FadeUp key={member.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden cursor-pointer group"
                style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.025)' }}
              >
                {/* Photo */}
                <div className="relative overflow-hidden" style={{ height: '220px' }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(8,10,12,0.7) 0%, transparent 50%)', opacity: 0.6 }}
                  />
                  {/* Hover overlay with bio */}
                  <motion.div
                    className="absolute inset-0 flex items-end p-4"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{ background: 'rgba(8,10,12,0.85)' }}
                  >
                    <p className="text-xs leading-relaxed" style={{ color: 'rgba(240,237,232,0.8)' }}>
                      {member.bio}
                    </p>
                  </motion.div>
                </div>

                {/* Info */}
                <div style={{ padding: '20px 22px 22px' }}>
                  <div className="font-bold mb-1" style={{ fontSize: '15px', letterSpacing: '-0.2px' }}>{member.name}</div>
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