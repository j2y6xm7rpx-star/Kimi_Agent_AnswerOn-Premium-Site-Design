import { Link } from 'react-router'
import { Check, ArrowRight, Sparkles, School, User } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const plans = [
  {
    name: 'Free',
    icon: User,
    price: '£0',
    period: '',
    description: 'For students who want to try AnswerOn.',
    features: [
      '10 questions per day',
      'All 7 subjects',
      'Step-by-step explanations',
      'Basic chat history',
      'Ads unlock more questions',
    ],
    cta: 'Get started free',
    filled: false,
  },
  {
    name: 'Pro',
    icon: Sparkles,
    price: '£4.99',
    period: '/month',
    description: 'For students who want to learn properly.',
    features: [
      'Unlimited questions',
      'No ads',
      'Saved question history',
      'Weakness detection',
      'Flashcards & revision tools',
      'Streaks & focus mode',
      'Relax mode with audio',
    ],
    cta: 'Go Pro',
    filled: true,
    badge: 'Most popular',
  },
  {
    name: 'School',
    icon: School,
    price: 'Custom',
    period: '',
    description: 'For schools that want every student to succeed.',
    features: [
      'All students get Pro',
      'Teacher homework builder',
      'Admin dashboard',
      'Progress analytics',
      'Seating plans',
      'Class management',
      'Priority support',
      'Annual licence',
    ],
    cta: 'Contact sales',
    filled: false,
  },
]

const comparison = [
  { feature: 'Questions per day', free: '10', pro: 'Unlimited', school: 'Unlimited' },
  { feature: 'Subjects', free: 'All 7', pro: 'All 7', school: 'All 7' },
  { feature: 'Step-by-step help', free: true, pro: true, school: true },
  { feature: 'Chat history', free: 'Last 3', pro: 'Unlimited', school: 'Unlimited' },
  { feature: 'Ads', free: true, pro: false, school: false },
  { feature: 'Weakness detection', free: false, pro: true, school: true },
  { feature: 'Flashcards', free: false, pro: true, school: true },
  { feature: 'Focus mode', free: false, pro: true, school: true },
  { feature: 'Relax mode', free: 'Basic', pro: 'Full', school: 'Full' },
  { feature: 'Homework builder', free: false, pro: false, school: true },
  { feature: 'Teacher tools', free: false, pro: false, school: true },
  { feature: 'Analytics', free: false, pro: 'Basic', school: 'Full' },
  { feature: 'Admin dashboard', free: false, pro: false, school: true },
  { feature: 'Priority support', free: false, pro: false, school: true },
]

export default function Pricing() {
  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        {/* Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-[64px] font-semibold text-navy leading-tight tracking-tight mb-4">
              Simple, calm pricing.
            </h1>
            <p className="text-lg text-[#666666] max-w-xl mx-auto">
              No hidden fees. No aggressive upsells. Just clear plans for students and schools.
            </p>
          </div>
        </SectionReveal>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto mb-20">
          {plans.map((plan, i) => (
            <SectionReveal key={plan.name} delay={i * 100}>
              <div
                className={`relative rounded-2xl p-6 lg:p-8 border transition-all hover:border-primary-blue/40 ${
                  plan.filled
                    ? 'bg-navy text-white border-navy shadow-elevated'
                    : 'bg-white border-black/[0.06]'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary-blue text-white text-xs font-semibold">
                    {plan.badge}
                  </span>
                )}

                <div className="mb-6">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      plan.filled ? 'bg-white/10' : 'bg-primary-blue/10'
                    }`}
                  >
                    <plan.icon className={`w-5 h-5 ${plan.filled ? 'text-white' : 'text-primary-blue'}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                  <p className={`text-sm ${plan.filled ? 'text-white/60' : 'text-[#666666]'}`}>
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className={`text-sm ${plan.filled ? 'text-white/60' : 'text-[#666666]'}`}>
                      {plan.period}
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.filled ? 'text-sage-green' : 'text-sage-green'
                        }`}
                      />
                      <span className={`text-sm ${plan.filled ? 'text-white/80' : 'text-[#666666]'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={plan.name === 'School' ? '#' : '/student'}
                  className={`block w-full text-center py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    plan.filled
                      ? 'bg-primary-blue text-white hover:bg-primary-blue/90'
                      : 'border border-navy/10 text-navy hover:bg-navy/5'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Comparison */}
        <SectionReveal>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-semibold text-navy text-center mb-8">Full comparison</h2>
            <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
              <div className="grid grid-cols-4 gap-0 text-sm">
                {/* Header */}
                <div className="px-4 py-3 font-semibold text-navy bg-navy/5">Feature</div>
                <div className="px-4 py-3 font-semibold text-navy bg-navy/5 text-center">Free</div>
                <div className="px-4 py-3 font-semibold text-navy bg-navy/5 text-center">Pro</div>
                <div className="px-4 py-3 font-semibold text-navy bg-navy/5 text-center">School</div>

                {/* Rows */}
                {comparison.map((row, i) => (
                  <>
                    <div
                      key={`f-${i}`}
                      className={`px-4 py-3 text-navy ${i % 2 === 0 ? 'bg-white' : 'bg-navy/[0.02]'}`}
                    >
                      {row.feature}
                    </div>
                    <div
                      key={`fr-${i}`}
                      className={`px-4 py-3 text-center ${i % 2 === 0 ? 'bg-white' : 'bg-navy/[0.02]'}`}
                    >
                      {typeof row.free === 'boolean' ? (
                        row.free ? (
                          <Check className="w-4 h-4 text-sage-green mx-auto" />
                        ) : (
                          <span className="text-navy/20">—</span>
                        )
                      ) : (
                        <span className="text-[#666666]">{row.free}</span>
                      )}
                    </div>
                    <div
                      key={`fp-${i}`}
                      className={`px-4 py-3 text-center ${i % 2 === 0 ? 'bg-white' : 'bg-navy/[0.02]'}`}
                    >
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? (
                          <Check className="w-4 h-4 text-sage-green mx-auto" />
                        ) : (
                          <span className="text-navy/20">—</span>
                        )
                      ) : (
                        <span className="text-[#666666]">{row.pro}</span>
                      )}
                    </div>
                    <div
                      key={`fs-${i}`}
                      className={`px-4 py-3 text-center ${i % 2 === 0 ? 'bg-white' : 'bg-navy/[0.02]'}`}
                    >
                      {typeof row.school === 'boolean' ? (
                        row.school ? (
                          <Check className="w-4 h-4 text-sage-green mx-auto" />
                        ) : (
                          <span className="text-navy/20">—</span>
                        )
                      ) : (
                        <span className="text-[#666666]">{row.school}</span>
                      )}
                    </div>
                  </>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal>
          <div className="text-center mt-16">
            <p className="text-[#666666] mb-4">Questions about pricing or school licences?</p>
            <Link
              to="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-navy/10 text-navy font-semibold hover:bg-navy/5 transition-colors"
            >
              Contact our team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
