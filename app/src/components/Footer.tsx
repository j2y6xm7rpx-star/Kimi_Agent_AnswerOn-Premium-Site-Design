import { Link } from 'react-router'
import { GraduationCap, ArrowRight } from 'lucide-react'

const footerLinks = {
  Product: [
    { label: 'How it works', path: '/how-it-works' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Subjects', path: '/student' },
    { label: 'For schools', path: '/school' },
  ],
  Company: [
    { label: 'About', path: '#' },
    { label: 'Blog', path: '#' },
    { label: 'Careers', path: '#' },
  ],
  Support: [
    { label: 'Help Center', path: '#' },
    { label: 'Contact', path: '#' },
    { label: 'Safety', path: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary-blue flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                AnswerOn
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Calm AI homework help for students who want to understand, not just copy.
            </p>
            <Link
              to="/student"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors"
            >
              Start learning
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-2">
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer">
                  Cookie Policy
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} AnswerOn. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/40">School-safe. Student-first. Teacher-approved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
