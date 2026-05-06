import { Link } from 'react-router'
import { BookOpen, MessageCircle, Lightbulb, ArrowRight, GraduationCap, School } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const steps = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Pick a subject',
    description: 'Choose from Maths, English, Biology, Chemistry, Physics, History, or Geography. Each AI is trained to help with that specific subject—not a generic chatbot.',
  },
  {
    number: '02',
    icon: MessageCircle,
    title: 'Ask a question',
    description: 'Type or paste any homework problem, revision topic, or concept you are stuck on. There are no stupid questions. Ask about equations, essays, formulas, or sources.',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Learn it properly',
    description: 'AnswerOn explains the method first, then guides you through each step. It asks you questions to check understanding. You learn, you do not just copy.',
  },
]

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        {/* Header */}
        <SectionReveal>
          <div className="text-center mb-20">
            <h1 className="text-4xl lg:text-[64px] font-semibold text-navy leading-tight tracking-tight mb-4">
              How AnswerOn works.
            </h1>
            <p className="text-lg text-[#666666] max-w-xl mx-auto">
              Three simple steps to calmer, clearer studying. No overwhelm. No confusion. Just understanding.
            </p>
          </div>
        </SectionReveal>

        {/* Steps */}
        <div className="max-w-4xl mx-auto space-y-12 lg:space-y-16">
          {steps.map((step, i) => (
            <SectionReveal key={step.number} delay={i * 100}>
              <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-start">
                <div className="flex items-center gap-4 md:w-48 shrink-0">
                  <span className="text-5xl lg:text-6xl font-bold text-navy/10">{step.number}</span>
                </div>
                <div className="flex-1">
                  <div className={`w-12 h-12 rounded-2xl bg-primary-blue/10 flex items-center justify-center mb-4`}>
                    <step.icon className="w-6 h-6 text-primary-blue" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-semibold text-navy mb-3">{step.title}</h3>
                  <p className="text-[#666666] text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Student vs School */}
        <SectionReveal>
          <div className="mt-24 lg:mt-32">
            <h2 className="text-2xl lg:text-3xl font-semibold text-navy text-center mb-12">
              Who is AnswerOn for?
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl border border-black/[0.06] p-8">
                <div className="w-12 h-12 rounded-2xl bg-primary-blue/10 flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6 text-primary-blue" />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3">For students</h3>
                <ul className="space-y-2.5">
                  {[
                    'Understand homework step by step',
                    'Revise topics before exams',
                    'Get calm explanations at any time',
                    'Track your weaknesses and improve',
                    'Build confidence without pressure',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#666666]">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-blue mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/student"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors"
                >
                  Start learning
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-white rounded-2xl border border-black/[0.06] p-8">
                <div className="w-12 h-12 rounded-2xl bg-sage-green/10 flex items-center justify-center mb-4">
                  <School className="w-6 h-6 text-sage-green" />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3">For schools</h3>
                <ul className="space-y-2.5">
                  {[
                    'Give every student a calm AI tutor',
                    'Generate homework with mark schemes',
                    'Track class and individual progress',
                    'Create visual seating plans',
                    'Manage teachers and permissions',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#666666]">
                      <span className="w-1.5 h-1.5 rounded-full bg-sage-green mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/school"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl border border-navy/10 text-navy text-sm font-semibold hover:bg-navy/5 transition-colors"
                >
                  View school plans
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
