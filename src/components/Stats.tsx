import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { useCounter } from '../hooks'
import FadeUp from './FadeUp'

interface Stat { end: number; suffix: string; label: string; desc: string }

const stats: Stat[] = [
  { end: 500, suffix: '+', label: 'Projects Completed', desc: 'Residential & commercial' },
  { end: 15, suffix: ' yrs', label: 'Experience', desc: 'Serving Alberta since 2009' },
  { end: 98, suffix: '%', label: 'Client Satisfaction', desc: 'Post-project survey average' },
  { end: 50, suffix: '+', label: 'Team Members', desc: 'Skilled in-house tradespeople' },
]

function StatCard({ stat, index, trigger }: { stat: Stat; index: number; trigger: boolean }) {
  const count = useCounter(stat.end, 2000, trigger)
  return (
    <FadeUp delay={index * 0.1}>
      <div
        className="py-10 px-8 lg:py-14 lg:px-10"
        style={{ borderRight: index < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}
      >
        <div className="font-black leading-none" style={{ fontSize: 'clamp(36px,5vw,56px)', letterSpacing: '-2px', color: '#FF7A00' }}>
          {count}{stat.suffix}
        </div>
        <div className="font-bold mt-3 mb-1 text-sm lg:text-base">{stat.label}</div>
        <div className="text-xs lg:text-sm" style={{ color: 'rgba(240,237,232,0.4)' }}>{stat.desc}</div>
      </div>
    </FadeUp>
  )
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <section ref={ref} style={{ background: '#080A0C', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="mx-auto grid grid-cols-2 lg:grid-cols-4" style={{ maxWidth: '1200px' }}>
        {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} trigger={inView} />)}
      </div>
    </section>
  )
}