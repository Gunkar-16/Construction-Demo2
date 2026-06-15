const footerColumns = [
  {
    heading: 'Services',
    links: ['Custom Builds', 'Renovations', 'Roofing', 'Home Additions', 'Commercial', 'Exterior Upgrades'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Projects', 'Team', 'Careers', 'Blog', 'Press'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'],
  },
]

export default function Footer() {
  return (
    <footer
      style={{
        background: '#080A0C',
        padding: '80px 60px 40px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <div
          className="grid gap-16 mb-16"
          style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr' }}
        >
          {/* Brand column */}
          <div>
            <div className="font-black text-2xl mb-4">
              <span style={{ color: '#FF7A00' }}>IRON</span>CLAD
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(240,237,232,0.45)', maxWidth: '280px' }}
            >
              Edmonton's most trusted construction partner since 2009. Building what
              matters — on time, on budget, without compromise.
            </p>
            <div className="mt-6 text-sm" style={{ color: 'rgba(240,237,232,0.35)' }}>
              <div>📍 10250 101 St NW, Edmonton, AB</div>
              <div className="mt-1.5">📞 (780) 555-0142</div>
              <div className="mt-1.5">✉️ hello@ironclad.build</div>
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <div
                className="text-xs font-bold uppercase mb-5"
                style={{
                  letterSpacing: '2px',
                  color: 'rgba(240,237,232,0.3)',
                }}
              >
                {col.heading}
              </div>
              {col.links.map((link) => (
                <div
                  key={link}
                  className="text-sm mb-2.5 cursor-pointer transition-colors duration-200"
                  style={{ color: 'rgba(240,237,232,0.5)' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.color = '#FF7A00')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.color = 'rgba(240,237,232,0.5)')}
                >
                  {link}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex justify-between items-center flex-wrap gap-4"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '32px',
          }}
        >
          <div className="text-xs" style={{ color: 'rgba(240,237,232,0.3)' }}>
            © 2025 Ironclad Construction Ltd. All rights reserved. AB Contractor Lic. #A-1208
          </div>
          <div className="flex gap-5">
            {['LinkedIn', 'Instagram', 'Houzz'].map((social) => (
              <span
                key={social}
                className="text-xs cursor-pointer transition-colors duration-200"
                style={{ color: 'rgba(240,237,232,0.4)' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLSpanElement).style.color = '#FF7A00')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLSpanElement).style.color = 'rgba(240,237,232,0.4)')}
              >
                {social}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
