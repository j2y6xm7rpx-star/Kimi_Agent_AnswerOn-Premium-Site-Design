import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X, GraduationCap } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'How it works', path: '/how-it-works' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Student', path: '/student' },
  { label: 'Schools', path: '/school' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isDark = location.pathname === '/' && !scrolled
  const bgClass = scrolled
    ? 'bg-white/90 backdrop-blur-md shadow-card border-b border-black/[0.06]'
    : 'bg-transparent'

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary-blue flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className={`font-display text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-navy'}`}>
                AnswerOn
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary-blue ${
                    location.pathname === link.path ? 'text-primary-blue' : isDark ? 'text-white/80' : 'text-navy/70'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/student"
                className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all border ${
                  isDark
                    ? 'border-white/20 text-white hover:bg-white/10'
                    : 'border-navy/10 text-navy hover:bg-navy/5'
                }`}
              >
                Start learning
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg ${isDark ? 'text-white' : 'text-navy'}`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-16 left-0 right-0 bg-white shadow-elevated border-b border-black/[0.06]">
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-primary-blue/10 text-primary-blue'
                      : 'text-navy/70 hover:bg-navy/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  to="/student"
                  className="block w-full text-center px-5 py-3 rounded-2xl bg-primary-blue text-white text-sm font-semibold"
                >
                  Start learning
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
