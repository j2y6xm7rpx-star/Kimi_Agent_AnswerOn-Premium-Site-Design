import { useState } from 'react'
import { Link } from 'react-router'
import { GraduationCap, ArrowRight, BookOpen, MessageCircle, Lightbulb, Check } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const steps = [
  {
    icon: BookOpen,
    title: 'Welcome to AnswerOn',
    desc: 'Calm AI homework help that teaches you step by step, not just gives answers.',
    content: (
      <div className="space-y-4">
        <p className="text-sm text-[#666666] leading-relaxed">
          AnswerOn is built for GCSE and KS3 students who want to actually understand their homework.
        </p>
        <div className="space-y-2">
          {['All major subjects covered', 'Step-by-step explanations', 'Relax and Focus modes', 'Weakness detection'].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-navy">
              <Check className="w-4 h-4 text-sage-green" />
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: MessageCircle,
    title: 'Ask anything',
    desc: 'Pick a subject and ask your question. The AI will guide you through the method.',
    content: (
      <div className="bg-navy/5 rounded-xl p-4 space-y-3">
        <div className="flex gap-2">
          <div className="w-6 h-6 rounded-full bg-primary-blue/20 flex items-center justify-center shrink-0">
            <span className="text-[10px] text-primary-blue font-bold">AI</span>
          </div>
          <div className="bg-white rounded-xl rounded-tl-none px-3 py-2 text-sm text-navy/80">
            Let's solve this together. What do you notice first?
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <div className="bg-primary-blue/10 rounded-xl rounded-tr-none px-3 py-2 text-sm text-navy/80">
            There are two variables on the left.
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: Lightbulb,
    title: 'Learn properly',
    desc: 'AnswerOn explains the method, checks your understanding, and tracks your progress.',
    content: (
      <div className="space-y-4">
        <p className="text-sm text-[#666666] leading-relaxed">
          Every conversation builds your understanding. AnswerOn remembers what you find hard and helps you improve.
        </p>
        <div className="flex gap-3">
          <div className="flex-1 bg-sage-green/10 rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-sage-green">28</p>
            <p className="text-xs text-[#666666]">Topics mastered</p>
          </div>
          <div className="flex-1 bg-primary-blue/10 rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-primary-blue">342</p>
            <p className="text-xs text-[#666666]">Questions asked</p>
          </div>
        </div>
      </div>
    ),
  },
]

export default function Onboarding() {
  const [step, setStep] = useState(0)

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <SectionReveal>
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-blue flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-semibold text-navy mb-2">{steps[step].title}</h1>
            <p className="text-sm text-[#666666]">{steps[step].desc}</p>
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          <div className="bg-white rounded-2xl border border-black/[0.06] p-6 mb-6">
            {steps[step].content}
          </div>
        </SectionReveal>

        <SectionReveal delay={150}>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === step ? 'bg-primary-blue' : 'bg-navy/10'
                  }`}
                />
              ))}
            </div>
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                to="/student"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors"
              >
                Start learning
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
