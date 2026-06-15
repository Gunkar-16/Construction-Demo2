import { motion } from 'framer-motion'

const projectCards = [
  {
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80',
    label: 'Commercial Build',
    sub: 'Downtown Tower · 2024',
    height: '280px',
    marginTop: '0',
  },
  {
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=700&q=80',
    label: 'Luxury Residence',
    sub: 'Windermere · 2024',
    height: '200px',
    marginTop: '80px',
  },
  {
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80',
    label: 'Industrial Facility',
    sub: 'Nisku · 2023',
    height: '200px',
    marginTop: '0',
  },
  {
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80',
    label: 'Heritage Reno',
    sub: 'Glenora · 2023',
    height: '280px',
    marginTop: '0',
  },
]

const heroStats = [
  { value: '500+', label: 'Projects' },
  { value: '15yr', label: 'Experience' },
  { value: '98%', label: 'Satisfaction' },
]

export default function Hero() {
  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: '100vh', padding: '0' }}
    >
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: i % 2 === 0 ? 'rgba(255,122,0,0.06)' : 'rgba(255,122,0,0.03)',
              width: `${180 + i * 100}px`,
              height: `${180 + i * 100}px`,
              left: `${[68, 78, 58, 83, 73][i]}%`,
              top: `${[28, 58, 18, 48, 68][i]}%`,
              transform: 'translate(-50%,-50%)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
          />
        ))}
        <div
          className="absolute right-0 top-0 bottom-0 hidden lg:block"
          style={{ width: '45%', background: 'linear-gradient(135deg, rgba(255,122,0,0.04) 0%, transparent 60%)' }}
        />
      </div>

      <div
        className="relative z-10 w-full mx-auto px-5 sm:px-8 lg:px-16"
        style={{ maxWidth: '1400px', paddingTop: '100px', paddingBottom: '60px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Left — copy */}
          <div className="text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span
                className="inline-block text-xs font-bold uppercase rounded-full border"
                style={{ padding: '5px 14px', background: 'rgba(255,122,0,0.12)', color: '#FF7A00', borderColor: 'rgba(255,122,0,0.2)', letterSpacing: '3px' }}
              >
                Edmonton's Premier Builder
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-serif font-black leading-none mt-6 mb-6"
              style={{ fontSize: 'clamp(36px,6vw,76px)', letterSpacing: '-2px' }}
            >
              Building Spaces That Last{' '}
              <span className="gradient-text">Generations</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base lg:text-lg leading-relaxed mb-8 mx-auto lg:mx-0"
              style={{ color: 'rgba(240,237,232,0.6)', maxWidth: '480px' }}
            >
              Ironclad Construction delivers commercial and residential projects with
              uncompromising quality, transparent pricing, and zero surprises — from
              foundation to final walkthrough.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex gap-3 flex-wrap justify-center lg:justify-start"
            >
              <a
                href="#contact"
                className="font-bold rounded-md border-none cursor-pointer transition-all duration-200 text-sm lg:text-base no-underline inline-block"
                style={{ background: '#FF7A00', color: '#0F1115', padding: '14px 28px' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#FF9A30'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#FF7A00'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
              >
                Get a Free Quote
              </a>
              <a
                href="#projects"
                className="font-semibold rounded-md cursor-pointer transition-all duration-200 text-sm lg:text-base no-underline inline-block"
                style={{ background: 'transparent', color: '#F0EDE8', border: '1px solid rgba(240,237,232,0.25)', padding: '14px 28px' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#FF7A00'; (e.currentTarget as HTMLElement).style.color = '#FF7A00' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,237,232,0.25)'; (e.currentTarget as HTMLElement).style.color = '#F0EDE8' }}
              >
                View Projects
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-8 mt-10 justify-center lg:justify-start"
            >
              {heroStats.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-black" style={{ fontSize: 'clamp(22px,3vw,30px)', color: '#FF7A00' }}>{value}</div>
                  <div className="text-xs font-medium uppercase tracking-widest mt-1" style={{ color: 'rgba(240,237,232,0.5)' }}>
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — project image grid (hidden on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="hidden md:block relative"
          >
            <div className="grid grid-cols-2 gap-3">
              {projectCards.map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="rounded-xl overflow-hidden cursor-pointer relative flex flex-col justify-end"
                  style={{
                    height: card.height,
                    marginTop: card.marginTop,
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <img
                    src={card.img}
                    alt={card.label}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }} />
                  <div className="relative z-10 p-4">
                    <div className="text-sm font-bold">{card.label}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: 'rgba(240,237,232,0.55)' }}>{card.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}