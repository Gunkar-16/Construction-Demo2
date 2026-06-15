import FadeUp from './FadeUp'

const trustPoints = ['No obligation quote', 'Response within 24hrs', '2-year warranty included']

export default function CTA() {
  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,122,0,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto text-center relative z-10" style={{ maxWidth: '800px' }}>
        <FadeUp>
          <span
            className="inline-block text-xs font-bold uppercase rounded-full border mb-8"
            style={{
              padding: '5px 14px',
              background: 'rgba(255,122,0,0.12)',
              color: '#FF7A00',
              borderColor: 'rgba(255,122,0,0.2)',
              letterSpacing: '3px',
            }}
          >
            Ready to Build?
          </span>

          <h2
            className="font-serif font-black leading-none mb-7"
            style={{ fontSize: 'clamp(40px,7vw,80px)', letterSpacing: '-2px' }}
          >
            Your Vision. Our <span className="gradient-text">Expertise.</span>
          </h2>

          <p
            className="text-lg leading-relaxed mx-auto mb-12"
            style={{ color: 'rgba(240,237,232,0.6)', maxWidth: '520px' }}
          >
            From a single room renovation to a multi-building campus — get a detailed,
            fixed-price quote within 5 business days. No cost, no obligation.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button
              className="font-bold rounded-md border-none cursor-pointer transition-all duration-200"
              style={{
                background: '#FF7A00',
                color: '#0F1115',
                fontSize: '16px',
                padding: '18px 44px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FF9A30'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#FF7A00'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Request Your Free Quote
            </button>
            <button
              className="font-semibold rounded-md cursor-pointer transition-all duration-200"
              style={{
                background: 'transparent',
                color: '#F0EDE8',
                border: '1px solid rgba(240,237,232,0.25)',
                fontSize: '16px',
                padding: '18px 44px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#FF7A00'
                e.currentTarget.style.color = '#FF7A00'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(240,237,232,0.25)'
                e.currentTarget.style.color = '#F0EDE8'
              }}
            >
              Call (780) 555-0142
            </button>
          </div>

          <div className="flex gap-10 justify-center mt-12 flex-wrap">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 text-sm"
                style={{ color: 'rgba(240,237,232,0.5)' }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: '#FF7A00' }}
                />
                {point}
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
