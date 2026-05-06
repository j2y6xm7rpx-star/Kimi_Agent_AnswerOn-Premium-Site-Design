import { Link } from 'react-router'
import { ArrowLeft, Users, TrendingUp, BookOpen, Clock, ChevronRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const students = [
  { name: 'Alice Brown', initials: 'AB', engagement: '92%', questions: 47, weak: 'Algebra' },
  { name: 'James Smith', initials: 'JS', engagement: '85%', questions: 38, weak: 'Grammar' },
  { name: 'Katie Miller', initials: 'KM', engagement: '78%', questions: 31, weak: 'Forces' },
  { name: 'Lucy Roberts', initials: 'LR', engagement: '95%', questions: 52, weak: 'None' },
  { name: 'Daniel Park', initials: 'DP', engagement: '64%', questions: 22, weak: 'Essays' },
  { name: 'Mia Evans', initials: 'ME', engagement: '71%', questions: 28, weak: 'Cell division' },
]

export default function ClassDetail() {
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
              <h1 className="text-3xl font-semibold text-navy">Year 10A</h1>
              <span className="px-2.5 py-1 rounded-lg bg-sage-green/10 text-sage-green text-xs font-medium">High engagement</span>
            </div>
            <p className="text-[#666666]">28 students • Maths, English, Science</p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Avg usage', value: '78%', icon: TrendingUp },
            { label: 'Total questions', value: '342', icon: BookOpen },
            { label: 'Last active', value: '2 min ago', icon: Clock },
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
            <h3 className="text-sm font-semibold text-navy mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary-blue" />
              Students
            </h3>
            <div className="space-y-2">
              {students.map((student) => (
                <Link
                  key={student.name}
                  to="/student-detail"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-navy/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-navy/10 flex items-center justify-center">
                      <span className="text-xs font-semibold text-navy">{student.initials}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-navy">{student.name}</p>
                      <p className="text-xs text-[#666666]">{student.questions} questions • Weak: {student.weak}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-navy">{student.engagement}</span>
                    <ChevronRight className="w-4 h-4 text-navy/30" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
