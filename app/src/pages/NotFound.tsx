import { Link } from 'react-router'
import { Home, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-2xl bg-navy/5 flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-navy/20">404</span>
        </div>
        <h1 className="text-3xl font-semibold text-navy mb-3">Page not found</h1>
        <p className="text-[#666666] mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary-blue text-white font-semibold hover:bg-primary-blue/90 transition-colors"
          >
            <Home className="w-4 h-4" />
            Go home
          </Link>
          <Link
            to="/student"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-navy/10 text-navy font-semibold hover:bg-navy/5 transition-colors"
          >
            Student dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
