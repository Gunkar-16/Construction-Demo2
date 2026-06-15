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
        borderTop: '1px solid rgba(255,255,255,0.06)',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <div
        className="mx-auto"
        style={{ maxWidth: '1200px', padding: '64px 20px 40px' }}
      >
        {/* Grid: 1 col mobile → 2 col sm → 4 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="font-black text-2xl mb-4">
              <span style={{ color: '#FF7A00' }}>IRON</span>CLAD
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: 'rgba(240,237,232,0.45)', maxWidth: '280px' }}
            >
              Edmonton's most trusted construction partner since 2009. Building what
              matters — on time, on budget, without compromise.
            </p>
            <div className="text-sm space-y-2" style={{ color: 'rgba(240,237,232,0.4)' }}>
              <div>📍 10250 101 St NW, Edmonton, AB</div>
              <div>📞 (780) 555-0142</div>
              <div>✉️ hello@ironclad.build</div>
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <div
                className="text-xs font-bold uppercase mb-5"
                style={{ letterSpacing: '2px', color: 'rgba(240,237,232,0.3)' }}
              >
                {col.heading}
              </div>
              <div className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <div
                    key={link}
                    className="text-sm cursor-pointer transition-colors duration-200"
                    style={{ color: 'rgba(240,237,232,0.5)' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.color = '#FF7A00')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.color = 'rgba(240,237,232,0.5)')}
                  >
                    {link}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '28px',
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