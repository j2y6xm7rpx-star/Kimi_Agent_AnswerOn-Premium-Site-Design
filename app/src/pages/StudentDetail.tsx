import { Link } from 'react-router'
import { ArrowLeft, TrendingUp, BookOpen, Clock, Target, Award } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const activity = [
  { action: 'Asked about quadratic equations', subject: 'Maths', time: '2 hours ago' },
  { action: 'Revised cell structure', subject: 'Biology', time: 'Yesterday' },
  { action: 'Practised essay planning', subject: 'English', time: '2 days ago' },
  { action: 'Worked on force diagrams', subject: 'Physics', time: '3 days ago' },
  { action: 'Reviewed organic chemistry', subject: 'Chemistry', time: '1 week ago' },
]

export default function StudentDetail() {
  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <Link to="/class-detail" className="inline-flex items-center gap-2 text-sm text-[#666666] hover:text-navy transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to class
        </Link>

        <SectionReveal>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-primary-blue/10 flex items-center justify-center">
              <span className="text-xl font-bold text-primary-blue">AB</span>
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-navy">Alice Brown</h1>
              <p className="text-sm text-[#666666]">Year 10A • 47 questions • 92% engagement</p>
            </div>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Questions', value: '47', icon: BookOpen },
            { label: 'Engagement', value: '92%', icon: TrendingUp },
            { label: 'Streak', value: '5 days', icon: Award },
            { label: 'Focus topic', value: 'Algebra', icon: Target },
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
              <Clock className="w-4 h-4 text-primary-blue" />
              Recent activity
            </h3>
            <div className="space-y-3">
              {activity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-navy/[0.02]">
                  <div className="w-2 h-2 rounded-full bg-primary-blue mt-2 shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-navy">{item.action}</p>
                    <p className="text-xs text-[#666666]">{item.subject} • {item.time}</p>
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
