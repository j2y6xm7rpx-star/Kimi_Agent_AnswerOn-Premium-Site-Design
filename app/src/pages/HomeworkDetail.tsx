import { Link } from 'react-router'
import { ArrowLeft, BookOpen, Users, Calendar, Check, Clock } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const submissions = [
  { name: 'Alice Brown', initials: 'AB', status: 'submitted', score: '8/10', time: '2 hours ago' },
  { name: 'James Smith', initials: 'JS', status: 'submitted', score: '7/10', time: 'Yesterday' },
  { name: 'Katie Miller', initials: 'KM', status: 'late', score: '6/10', time: 'Just now' },
  { name: 'Lucy Roberts', initials: 'LR', status: 'submitted', score: '9/10', time: '1 day ago' },
  { name: 'Daniel Park', initials: 'DP', status: 'pending', score: '-', time: '-' },
]

export default function HomeworkDetail() {
  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <Link to="/school" className="inline-flex items-center gap-2 text-sm text-[#666666] hover:text-navy transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to dashboard
        </Link>

        <SectionReveal>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-semibold text-navy">Quadratic equations</h1>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 text-xs font-medium">Active</span>
            </div>
            <p className="text-[#666666]">Maths • Year 10A • Due tomorrow</p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Class', value: 'Year 10A', icon: Users },
            { label: 'Subject', value: 'Maths', icon: BookOpen },
            { label: 'Due date', value: 'Tomorrow', icon: Calendar },
          ].map((stat, i) => (
            <SectionReveal key={stat.label} delay={i * 50}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary-blue" />
                </div>
                <div>
                  <p className="text-xs text-[#666666]">{stat.label}</p>
                  <p className="text-lg font-semibold text-navy">{stat.value}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={150}>
          <div className="bg-white rounded-2xl border border-black/[0.06] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-navy">Submissions</h3>
              <span className="text-xs text-[#666666]">4/5 submitted</span>
            </div>
            <div className="space-y-2">
              {submissions.map((s) => (
                <div key={s.name} className="flex items-center justify-between p-3 rounded-xl bg-navy/[0.02]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center">
                      <span className="text-xs font-semibold text-navy">{s.initials}</span>
                    </div>
                    <div>
                      <p className="text-sm text-navy">{s.name}</p>
                      <p className="text-xs text-[#666666]">{s.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        s.status === 'submitted'
                          ? 'bg-sage-green/10 text-sage-green'
                          : s.status === 'late'
                          ? 'bg-amber-500/10 text-amber-600'
                          : 'bg-navy/5 text-navy/40'
                      }`}
                    >
                      {s.status === 'submitted' ? (
                        <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Submitted</span>
                      ) : s.status === 'late' ? (
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Late</span>
                      ) : (
                        'Pending'
                      )}
                    </span>
                    <span className="text-sm font-medium text-navy w-12 text-right">{s.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
