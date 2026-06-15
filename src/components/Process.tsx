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
            className="font-black leading-none mb-14"
            style={{ fontSize: 'clamp(32px,5vw,60px)', letterSpacing: '-1.5px' }}
          >
            Simple Process. <span className="gradient-text">Zero Guesswork.</span>
          </h2>
        </FadeUp>

        {/* Mobile: stacked vertical; md+: horizontal row */}
        <div className="flex flex-col md:flex-row items-stretch gap-0">
          {steps.map((step, i) => (
            <div key={step.n} className="flex md:flex-col items-start md:items-start flex-1 min-w-0">
              <FadeUp delay={i * 0.12} style={{ flex: 1, padding: '0 20px 0 0', paddingLeft: i === 0 ? '0' : undefined }}>
                {/* Mobile: left border accent; Desktop: top bar */}
                <div className="flex md:flex-col items-start gap-4 md:gap-0">
                  <div
                    className="flex-shrink-0 md:mb-4 md:w-10 h-10 md:h-auto"
                    style={{ width: '3px', background: '#FF7A00', borderRadius: '999px', minHeight: '100%' }}
                  />
                  <div className="md:hidden" style={{ width: '3px', background: 'transparent' }} />
                  <div className="flex-1 pb-8 md:pb-0 md:px-6">
                    {/* Desktop accent line */}
                    <div
                      className="hidden md:block mb-5 rounded-full"
                      style={{ width: '40px', height: '3px', background: '#FF7A00' }}
                    />
                    <div
                      className="font-black leading-none mb-4"
                      style={{ fontSize: '40px', color: 'rgba(255,122,0,0.18)', letterSpacing: '-2px' }}
                    >
                      {step.n}
                    </div>
                    <h3 className="font-bold mb-2" style={{ fontSize: '18px' }}>{step.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.5)' }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              </FadeUp>
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block self-start pt-14 flex-shrink-0"
                  style={{ color: 'rgba(255,122,0,0.3)', fontSize: '22px' }}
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