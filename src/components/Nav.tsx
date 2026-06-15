import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled } from '../hooks'

const links = ['Projects', 'Services', 'Process', 'Team', 'Contact']

export default function Nav() {
  const scrolled = useScrolled(40)
  const [menuOpen, setMenuOpen] = useState(false)

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300"
        style={{
          padding: '18px 32px',
          background: scrolled || menuOpen ? 'rgba(15,17,21,0.97)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'none',
          borderBottom: scrolled || menuOpen ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="font-black text-xl tracking-tight">
          <span style={{ color: '#FF7A00' }}>IRON</span>CLAD
        </div>

        {/* Desktop links */}
        <ul className="hidden lg:flex gap-9 list-none">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium transition-colors duration-200 no-underline"
                style={{ color: 'rgba(240,237,232,0.6)' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#FF7A00')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(240,237,232,0.6)')}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            className="hidden lg:block font-bold rounded-md border-none cursor-pointer transition-all duration-200 text-sm"
            style={{ background: '#FF7A00', color: '#0F1115', padding: '10px 22px' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#FF9A30'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#FF7A00'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Get a Quote
          </button>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-center gap-1.5 cursor-pointer border-none bg-transparent p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-6 rounded-full"
              style={{ background: '#F0EDE8' }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-6 rounded-full"
              style={{ background: '#F0EDE8' }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-6 rounded-full"
              style={{ background: '#F0EDE8' }}
              transition={{ duration: 0.2 }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center lg:hidden"
            style={{ background: 'rgba(8,10,12,0.98)', paddingTop: '80px' }}
          >
            <ul className="list-none flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="no-underline font-bold text-3xl"
                    style={{ color: '#F0EDE8' }}
                    onClick={() => setMenuOpen(false)}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#FF7A00')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#F0EDE8')}
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <button
                className="font-bold rounded-md border-none cursor-pointer"
                style={{ background: '#FF7A00', color: '#0F1115', fontSize: '16px', padding: '16px 40px' }}
                onClick={() => setMenuOpen(false)}
              >
                Get a Free Quote
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-8 text-sm"
              style={{ color: 'rgba(240,237,232,0.4)' }}
            >
              (780) 555-0142
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}