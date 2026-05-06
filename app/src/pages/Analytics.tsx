import { Link } from 'react-router'
import { ArrowLeft, TrendingUp, TrendingDown, Minus, BarChart3, BookOpen, Target } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const metrics = [
  { label: 'Total questions', value: '342', change: '+18%', trend: 'up' },
  { label: 'Topics mastered', value: '28', change: '+5%', trend: 'up' },
  { label: 'Avg session time', value: '12m', change: '-3%', trend: 'down' },
  { label: 'Weekly streak', value: '5 days', change: '0%', trend: 'flat' },
]

const subjectBreakdown = [
  { name: 'Maths', questions: 98, accuracy: 76, color: 'bg-primary-blue' },
  { name: 'English', questions: 64, accuracy: 82, color: 'bg-amber-500' },
  { name: 'Biology', questions: 45, accuracy: 68, color: 'bg-sage-green' },
  { name: 'Chemistry', questions: 52, accuracy: 71, color: 'bg-purple-500' },
  { name: 'Physics', questions: 38, accuracy: 55, color: 'bg-cyan-500' },
  { name: 'History', questions: 28, accuracy: 84, color: 'bg-rose-500' },
  { name: 'Geography', questions: 17, accuracy: 79, color: 'bg-emerald-500' },
]

const weeklyActivity = [
  { day: 'Mon', hours: 1.2 },
  { day: 'Tue', hours: 2.1 },
  { day: 'Wed', hours: 0.8 },
  { day: 'Thu', hours: 1.5 },
  { day: 'Fri', hours: 2.8 },
  { day: 'Sat', hours: 0.5 },
  { day: 'Sun', hours: 1.9 },
]

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'up') return <TrendingUp className="w-3.5 h-3.5 text-sage-green" />
  if (trend === 'down') return <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
  return <Minus className="w-3.5 h-3.5 text-[#666666]" />
}

export default function Analytics() {
  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <Link to="/student" className="inline-flex items-center gap-2 text-sm text-[#666666] hover:text-navy transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to dashboard
        </Link>

        <SectionReveal>
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-navy mb-2">Your progress</h1>
            <p className="text-[#666666]">See how you are improving over time.</p>
          </div>
        </SectionReveal>

        {/* Metrics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((m, i) => (
            <SectionReveal key={m.label} delay={i * 50}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-5">
                <p className="text-xs text-[#666666] mb-2">{m.label}</p>
                <p className="text-2xl font-bold text-navy mb-2">{m.value}</p>
                <div className="flex items-center gap-1">
                  <TrendIcon trend={m.trend} />
                  <span className={`text-xs font-medium ${m.trend === 'up' ? 'text-sage-green' : m.trend === 'down' ? 'text-rose-500' : 'text-[#666666]'}`}>
                    {m.change}
                  </span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Weekly activity */}
          <SectionReveal delay={100}>
            <div className="bg-white rounded-2xl border border-black/[0.06] p-6">
              <h3 className="text-sm font-semibold text-navy mb-6 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary-blue" />
                Weekly activity
              </h3>
              <div className="flex items-end gap-3 h-40">
                {weeklyActivity.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-lg bg-primary-blue/20 relative overflow-hidden"
                      style={{ height: `${(day.hours / 3) * 100}%` }}
                    >
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-primary-blue rounded-lg"
                        style={{ height: '100%' }}
                      />
                    </div>
                    <span className="text-xs text-[#666666]">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Subject breakdown */}
          <SectionReveal delay={150}>
            <div className="bg-white rounded-2xl border border-black/[0.06] p-6">
              <h3 className="text-sm font-semibold text-navy mb-6 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary-blue" />
                Subject breakdown
              </h3>
              <div className="space-y-3">
                {subjectBreakdown.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <span className="w-16 text-xs text-navy">{s.name}</span>
                    <div className="flex-1 h-6 bg-navy/5 rounded-lg overflow-hidden relative">
                      <div
                        className={`h-full rounded-lg ${s.color}`}
                        style={{ width: `${s.accuracy}%`, opacity: 0.7 }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-navy">
                        {s.questions} questions
                      </span>
                    </div>
                    <span className="w-10 text-xs text-[#666666] text-right">{s.accuracy}%</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Weak topics focus */}
        <SectionReveal delay={200}>
          <div className="mt-6 bg-white rounded-2xl border border-black/[0.06] p-6">
            <h3 className="text-sm font-semibold text-navy mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-rose-500" />
              Focus areas
            </h3>
            <p className="text-sm text-[#666666] mb-4">Topics where you could improve the most.</p>
            <div className="flex flex-wrap gap-2">
              {['Quadratic equations', 'Cell division', 'Force diagrams', 'Essay structure', 'Organic chemistry'].map(
                (topic) => (
                  <span key={topic} className="px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-600 text-xs font-medium">
                    {topic}
                  </span>
                )
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
