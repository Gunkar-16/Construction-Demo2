import FadeUp from './FadeUp'

const steps = [
  {
    n: '01',
    title: 'Consultation',
    desc: 'Free 60-minute discovery call to understand your project, budget, and timeline.',
  },
  {
    n: '02',
    title: 'Planning',
    desc: 'Detailed scope, architectural drawings, permits, and a fixed-price contract.',
  },
  {
    n: '03',
    title: 'Construction',
    desc: 'Skilled crews on-site daily. Weekly owner updates. Real-time dashboard access.',
  },
  {
    n: '04',
    title: 'Final Inspection',
    desc: 'Rigorous walkthrough, deficiency resolution, and 2-year workmanship warranty.',
  },
]

export default function Process() {
  return (
    <section id="process" className="section-padding">
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <FadeUp>
          <p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>
            How We Work
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-black leading-none mb-20"
            style={{ fontSize: 'clamp(36px,5vw,60px)', letterSpacing: '-1.5px' }}
          >
            Simple Process. <span className="gradient-text">Zero Guesswork.</span>
          </h2>
        </FadeUp>

        <div className="flex items-start gap-0 flex-wrap md:flex-nowrap">
          {steps.map((step, i) => (
            <div key={step.n} className="flex items-start flex-1 min-w-[200px]">
              <FadeUp delay={i * 0.12} style={{ flex: 1, padding: '0 30px' }}>
                <div
                  className="font-black leading-none mb-4"
                  style={{ fontSize: '48px', color: 'rgba(255,122,0,0.18)', letterSpacing: '-2px' }}
                >
                  {step.n}
                </div>
                <div
                  className="mb-5 rounded-full"
                  style={{ width: '40px', height: '3px', background: '#FF7A00' }}
                />
                <h3 className="font-bold mb-3" style={{ fontSize: '20px' }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.5)' }}>
                  {step.desc}
                </p>
              </FadeUp>
              {i < steps.length - 1 && (
                <div
                  className="pt-14 flex-shrink-0 hidden md:block"
                  style={{ color: 'rgba(255,122,0,0.3)', fontSize: '24px' }}
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
