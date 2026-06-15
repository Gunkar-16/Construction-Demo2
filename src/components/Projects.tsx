import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

interface Project {
  title: string; cat: string; year: string; tall: boolean; desc: string; img: string;
}

const projects: Project[] = [
  {
    title: 'Vertex Tower',
    cat: 'Commercial',
    year: '2024',
    tall: true,
    desc: '22-storey mixed-use tower in downtown Edmonton. Steel frame, curtain wall glazing, LEED Gold certified.',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    title: 'The Windermere Estate',
    cat: 'Luxury Residential',
    year: '2024',
    tall: false,
    desc: '8,400 sq ft custom home with heated driveway and resort-style outdoor living.',
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  },
  {
    title: 'Aurora Fitness Centre',
    cat: 'Commercial Reno',
    year: '2023',
    tall: false,
    desc: '42,000 sq ft industrial-to-gym conversion with full mechanical overhaul.',
    img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
  },
  {
    title: 'Glenora Heritage Reno',
    cat: 'Renovation',
    year: '2023',
    tall: true,
    desc: 'Full renovation of a 1920s character home, preserving original millwork throughout.',
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
  },
  {
    title: 'Pinnacle Business Park',
    cat: 'Industrial',
    year: '2023',
    tall: false,
    desc: 'Four-building industrial campus, 160,000 sq ft, delivered 3 weeks ahead of schedule.',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    title: 'River Valley Townhomes',
    cat: 'Multi-Family',
    year: '2022',
    tall: false,
    desc: '36-unit townhome community with net-zero energy design and shared rooftop amenity.',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="sp">
      <div className="mx-auto" style={{ maxWidth: '1300px' }}>
        <FadeUp><p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>Featured Work</p></FadeUp>

        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 mb-12">
          <FadeUp>
            <h2 className="font-black leading-none" style={{ fontSize: 'clamp(32px,5vw,58px)', letterSpacing: '-1.5px', maxWidth: '500px' }}>
              Projects That Define <span className="gradient-text">Skylines</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <button
              className="font-semibold rounded-md cursor-pointer transition-all duration-200 self-start sm:self-auto text-sm whitespace-nowrap"
              style={{ background: 'transparent', color: '#F0EDE8', border: '1px solid rgba(240,237,232,0.25)', padding: '12px 24px' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FF7A00'; e.currentTarget.style.color = '#FF7A00' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(240,237,232,0.25)'; e.currentTarget.style.color = '#F0EDE8' }}
            >
              View All →
            </button>
          </FadeUp>
        </div>

        {/* Responsive: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {projects.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl overflow-hidden cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#111318' }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: p.tall ? '280px' : '200px' }}>
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500"
                    loading="lazy"
                    style={{ transform: 'scale(1.01)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.01)')}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,15,0.6) 0%, transparent 50%)' }} />
                  <div className="absolute top-4 right-4">
                    <span
                      className="inline-block text-xs font-bold uppercase rounded-full"
                      style={{ padding: '4px 12px', background: 'rgba(255,122,0,0.15)', color: '#FF7A00', border: '1px solid rgba(255,122,0,0.25)', letterSpacing: '0.8px' }}
                    >
                      {p.cat}
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-5 lg:p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold" style={{ fontSize: '17px', letterSpacing: '-0.3px' }}>{p.title}</h3>
                    <span className="text-xs font-semibold ml-3 flex-shrink-0" style={{ color: 'rgba(240,237,232,0.35)' }}>{p.year}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.5)' }}>{p.desc}</p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}