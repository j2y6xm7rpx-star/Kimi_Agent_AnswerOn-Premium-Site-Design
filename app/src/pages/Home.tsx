import { Link } from 'react-router'
import { useState } from 'react'
import {
  ArrowRight,
  Play,
  BookOpen,
  Brain,
  FileText,
  Shield,
  Check,
  Sparkles,
  MessageCircle,
  Zap,
  Moon,
  Sun,
  ChevronRight,
} from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

/* ─── Orbital Icon component ─── */
function OrbitalIcon({
  center: CenterIcon,
  satellites,
}: {
  center: React.ElementType
  satellites: React.ElementType[]
}) {
  return (
    <div className="orbit-container mx-auto">
      <div className="orbit-center">
        <CenterIcon className="w-10 h-10" />
      </div>
      {satellites.map((Sat, i) => (
        <div
          key={i}
          className={`orbit-satellite ${i === 0 ? 'orbit-satellite-1' : 'orbit-satellite-2'}`}
          style={{ animationDelay: i === 1 ? '-5s' : '0s' }}
        >
          <Sat className="w-5 h-5" />
        </div>
      ))}
    </div>
  )
}

/* ─── Hero ─── */
function Hero() {
  const [relaxMode, setRelaxMode] = useState(true)

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-navy via-soft-navy to-navy overflow-hidden">
      <div className="hero-glow-container" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 pt-28 lg:pt-36 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[70vh]">
          {/* Left: text */}
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {['Subject-specific AIs', 'Step-by-step explanations', 'Relaxing blue UI', 'School plans available'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-medium text-white/80"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>

            <h1 className="font-sans text-4xl md:text-5xl lg:text-[64px] font-semibold leading-[1.15] tracking-tight text-white">
              Stress-free homework help,{' '}
              <span className="text-primary-blue">step by step.</span>
            </h1>

            <p className="text-lg text-white/60 leading-relaxed max-w-lg">
              Pick a subject, ask a question, and your calm AI tutor walks you through the method—not just the answer.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/student"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary-blue text-white font-semibold hover:scale-[1.02] transition-transform"
              >
                Start learning
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                <Play className="w-4 h-4" />
                Watch how it works
              </Link>
            </div>
          </div>

          {/* Right: hero card */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="glass-card w-full max-w-md p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white/90">Relax mode</span>
                <button
                  onClick={() => setRelaxMode(!relaxMode)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    relaxMode ? 'bg-primary-blue' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      relaxMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <p className="text-sm text-white/60 leading-relaxed">
                Soft colours, optional background audio, calmer animations.
              </p>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary-blue/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-primary-blue" />
                  </div>
                  <div className="bg-white/5 rounded-xl rounded-tl-none px-4 py-3">
                    <p className="text-sm text-white/90">
                      Let's break this down together. What's the first thing you notice about the equation?
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="bg-primary-blue/20 rounded-xl rounded-tr-none px-4 py-3">
                    <p className="text-sm text-white/90">I see there are two variables on the left side.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="text"
                  placeholder="Ask your question..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-primary-blue/50"
                />
                <button className="w-9 h-9 rounded-lg bg-primary-blue flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="pt-2 border-t border-white/10">
                <p className="text-xs text-white/50 leading-relaxed">
                  <span className="text-primary-blue font-medium">Tip:</span> Use AnswerOn as a tutor, not a cheat. Ask it to explain, then try a step yourself.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Trust / Promise ─── */
function TrustSection() {
  const pillars = [
    {
      icon: BookOpen,
      satellites: [Sparkles, Zap],
      title: 'Calm Tutoring',
      desc: 'No rushing, no shouting. Just clear, patient explanations that help you understand the method.',
    },
    {
      icon: Brain,
      satellites: [Check, Sparkles],
      title: 'Weakness Detection',
      desc: 'Know exactly which topics need more attention. AnswerOn tracks what you find hard and helps you practice.',
    },
    {
      icon: FileText,
      satellites: [Zap, Check],
      title: 'Homework Builder',
      desc: 'Teachers generate, assign, and track homework in minutes. Mark schemes and hints included.',
    },
    {
      icon: Shield,
      satellites: [Sparkles, Check],
      title: 'School Safe',
      desc: 'Built for the classroom, not the playground. Curriculum-aligned, teacher-controlled, student-friendly.',
    },
  ]

  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl lg:text-[48px] font-semibold text-navy text-center leading-tight tracking-tight max-w-3xl mx-auto mb-16">
            Why students actually understand things with AnswerOn.
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {pillars.map((pillar, i) => (
            <SectionReveal key={pillar.title} delay={i * 100}>
              <div className="group bg-white rounded-2xl p-8 border border-black/[0.06] hover:border-primary-blue/40 transition-colors">
                <div className="mb-6">
                  <OrbitalIcon center={pillar.icon} satellites={pillar.satellites} />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3">{pillar.title}</h3>
                <p className="text-[#666666] leading-relaxed">{pillar.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Product Preview Split ─── */
function ProductPreview() {
  return (
    <section className="bg-[#EAE9E5] py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <SectionReveal>
            <div className="space-y-6">
              <span className="text-sm font-medium text-primary-blue uppercase tracking-wide">
                For students
              </span>
              <h3 className="text-3xl lg:text-[40px] font-semibold text-navy leading-tight tracking-tight">
                Understand homework, don't just finish it.
              </h3>
              <p className="text-[#666666] text-lg leading-relaxed">
                Use AnswerOn to understand homework, revise topics, and get calm explanations when you're stuck at 9 PM.
                No more panic. No more copying.
              </p>
              <ul className="space-y-3">
                {[
                  'Step-by-step explanations for every subject',
                  'Relax mode for calmer studying',
                  'Weakness detection to find your gaps',
                  'Unlimited questions with Pro',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[#666666]">
                    <div className="w-5 h-5 rounded-full bg-sage-green/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-sage-green" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/student"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-navy/10 text-navy font-semibold hover:bg-navy/5 transition-colors"
              >
                Start as a student
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>

          <SectionReveal delay={200}>
            <div className="relative">
              <img
                src="/images/student-dashboard.png"
                alt="Student Dashboard"
                className="w-full rounded-3xl shadow-elevated"
              />
            </div>
          </SectionReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-24 lg:mt-32">
          <SectionReveal>
            <div className="relative order-2 lg:order-1">
              <img
                src="/images/teacher-dashboard.png"
                alt="School Dashboard"
                className="w-full rounded-3xl shadow-elevated"
              />
            </div>
          </SectionReveal>

          <SectionReveal delay={200}>
            <div className="space-y-6 order-1 lg:order-2">
              <span className="text-sm font-medium text-primary-blue uppercase tracking-wide">
                For schools
              </span>
              <h3 className="text-3xl lg:text-[40px] font-semibold text-navy leading-tight tracking-tight">
                Give every student a calm AI tutor.
              </h3>
              <p className="text-[#666666] text-lg leading-relaxed">
                Plus tools for homework generation, seating plans, progress tracking, and admin oversight.
                Built for real classrooms.
              </p>
              <ul className="space-y-3">
                {[
                  'Homework builder with auto mark schemes',
                  'Visual seating plans for every class',
                  'Progress analytics by student and topic',
                  'Admin controls and teacher management',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[#666666]">
                    <div className="w-5 h-5 rounded-full bg-sage-green/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-sage-green" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/school"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-navy/10 text-navy font-semibold hover:bg-navy/5 transition-colors"
              >
                View school plans
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

/* ─── Focus & Relax Modes ─── */
function ModesSection() {
  const [mode, setMode] = useState<'focus' | 'relax'>('relax')

  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-[48px] font-semibold text-navy leading-tight tracking-tight mb-4">
              Two ways to study.
            </h2>
            <p className="text-[#666666] text-lg max-w-xl mx-auto">
              Switch between Focus mode for deep work, or Relax mode for calmer, less pressured studying.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white rounded-2xl p-1.5 border border-black/[0.06] shadow-card">
              <button
                onClick={() => setMode('focus')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                  mode === 'focus'
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-navy/60 hover:text-navy'
                }`}
              >
                <Sun className="w-4 h-4" />
                Focus mode
              </button>
              <button
                onClick={() => setMode('relax')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                  mode === 'relax'
                    ? 'bg-primary-blue text-white shadow-sm'
                    : 'text-navy/60 hover:text-navy'
                }`}
              >
                <Moon className="w-4 h-4" />
                Relax mode
              </button>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={200}>
          <div className="max-w-3xl mx-auto">
            <div
              className={`rounded-3xl border p-8 lg:p-10 transition-all duration-500 ${
                mode === 'focus'
                  ? 'bg-navy border-white/10'
                  : 'bg-[#E8F0FE] border-primary-blue/20'
              }`}
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    mode === 'focus' ? 'bg-white/10' : 'bg-primary-blue/20'
                  }`}
                >
                  {mode === 'focus' ? (
                    <Sun className="w-6 h-6 text-white" />
                  ) : (
                    <Moon className="w-6 h-6 text-primary-blue" />
                  )}
                </div>
                <div>
                  <h4
                    className={`text-xl font-semibold mb-1 ${
                      mode === 'focus' ? 'text-white' : 'text-navy'
                    }`}
                  >
                    {mode === 'focus' ? 'Focus mode' : 'Relax mode'}
                  </h4>
                  <p
                    className={`text-sm ${
                      mode === 'focus' ? 'text-white/60' : 'text-navy/60'
                    }`}
                  >
                    {mode === 'focus'
                      ? 'Hide distractions. Show only the question, explanation, and input box.'
                      : 'Softer colours, calmer animations, optional background audio cues.'}
                  </p>
                </div>
              </div>

              <div
                className={`rounded-2xl p-6 space-y-4 ${
                  mode === 'focus' ? 'bg-dark-navy/50' : 'bg-white/70'
                }`}
              >
                <div className="flex gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      mode === 'focus' ? 'bg-white/10' : 'bg-primary-blue/20'
                    }`}
                  >
                    <MessageCircle
                      className={`w-4 h-4 ${
                        mode === 'focus' ? 'text-white/80' : 'text-primary-blue'
                      }`}
                    />
                  </div>
                  <div
                    className={`rounded-xl rounded-tl-none px-4 py-3 ${
                      mode === 'focus' ? 'bg-white/10' : 'bg-white'
                    }`}
                  >
                    <p
                      className={`text-sm ${
                        mode === 'focus' ? 'text-white/90' : 'text-navy/80'
                      }`}
                    >
                      Let's solve this step by step. First, can you identify the known variables?
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Type your answer..."
                    className={`flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none ${
                      mode === 'focus'
                        ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-white/20'
                        : 'bg-white border border-black/[0.06] text-navy placeholder:text-navy/40 focus:border-primary-blue/30'
                    }`}
                  />
                </div>
              </div>

              {mode === 'relax' && (
                <div className="mt-6 flex justify-center">
                  <div className="breath-wrapper">
                    <div className="breath-ring" />
                    <div className="breath-core" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── Proof & Pricing Preview ─── */
function ProofSection() {
  return (
    <section className="bg-ivory py-24 lg:py-32 border-t border-black/[0.06]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <SectionReveal>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 mb-16">
            {['Oakwood Academy', 'Riverside School', 'Greenfield College', 'St. James High'].map(
              (school) => (
                <div key={school} className="flex items-center gap-2 text-[#666666]/60">
                  <div className="w-6 h-6 rounded-md bg-navy/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-navy/40" />
                  </div>
                  <span className="text-sm font-medium">{school}</span>
                </div>
              )
            )}
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="bg-white rounded-2xl p-8 lg:p-10 border border-black/[0.06]">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Sparkles key={star} className="w-5 h-5 text-primary-blue" />
                ))}
              </div>
              <blockquote className="text-lg lg:text-xl text-navy leading-relaxed mb-6">
                "I used to panic before Chemistry exams. Now I just ask AnswerOn to walk me through the balancing equations step by step. It never rushes me."
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-blue/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary-blue">AL</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-navy">A. L., Student</p>
                  <p className="text-xs text-[#666666]">Year 10, Oakwood Academy</p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={200}>
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-semibold text-navy mb-3">
              Simple, calm pricing.
            </h3>
            <p className="text-[#666666]">No hidden fees. No aggressive upsells.</p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              name: 'Free',
              price: '£0',
              desc: '10 questions/day',
              features: ['All subjects', 'Step-by-step help', 'Ads unlock more'],
              cta: 'Get started',
              filled: false,
            },
            {
              name: 'Pro',
              price: '£4.99',
              period: '/month',
              desc: 'Unlimited questions',
              features: [
                'No ads',
                'Saved history',
                'Weakness detection',
                'Flashcards',
                'Streaks & Focus tools',
              ],
              cta: 'Go Pro',
              filled: true,
            },
            {
              name: 'School',
              price: 'Custom',
              desc: 'Annual licence',
              features: [
                'All students get Pro',
                'Teacher tools',
                'Admin dashboard',
                'Analytics & reports',
                'Priority support',
              ],
              cta: 'Contact sales',
              filled: false,
            },
          ].map((plan, i) => (
            <SectionReveal key={plan.name} delay={i * 100}>
              <div
                className={`rounded-2xl p-6 lg:p-8 border transition-all hover:border-primary-blue/40 ${
                  plan.filled
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white border-black/[0.06]'
                }`}
              >
                <div className="mb-4">
                  <h4
                    className={`text-sm font-semibold uppercase tracking-wide mb-2 ${
                      plan.filled ? 'text-primary-blue' : 'text-primary-blue'
                    }`}
                  >
                    {plan.name}
                  </h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    {plan.period && (
                      <span className={plan.filled ? 'text-white/60' : 'text-[#666666]'}>
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mt-1 ${plan.filled ? 'text-white/60' : 'text-[#666666]'}`}>
                    {plan.desc}
                  </p>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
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
                  to="/pricing"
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
      </div>
    </section>
  )
}

/* ─── Subjects Section ─── */
function SubjectsSection() {
  const subjects = [
    { name: 'Maths', icon: '∫', color: 'bg-primary-blue/10 text-primary-blue', desc: 'Step-by-step working' },
    { name: 'English', icon: '✎', color: 'bg-amber-500/10 text-amber-600', desc: 'Essay planning help' },
    { name: 'Biology', icon: '⚗', color: 'bg-sage-green/10 text-sage-green', desc: 'Clear analogies' },
    { name: 'Chemistry', icon: '⚛', color: 'bg-purple-500/10 text-purple-600', desc: 'Equation balancing' },
    { name: 'Physics', icon: '⛭', color: 'bg-cyan-500/10 text-cyan-600', desc: 'Formula guidance' },
    { name: 'History', icon: '⌛', color: 'bg-rose-500/10 text-rose-600', desc: 'Source analysis' },
    { name: 'Geography', icon: '❁', color: 'bg-emerald-500/10 text-emerald-600', desc: 'Case study help' },
  ]

  return (
    <section className="bg-[#EAE9E5] py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-[48px] font-semibold text-navy leading-tight tracking-tight mb-4">
              Every subject, explained calmly.
            </h2>
            <p className="text-[#666666] text-lg max-w-xl mx-auto">
              Each AI is tailored to the subject. Maths shows working. English helps plan. Sciences use analogies.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {subjects.map((subject, i) => (
            <SectionReveal key={subject.name} delay={i * 50}>
              <div className="bg-white rounded-2xl p-5 border border-black/[0.06] hover:border-primary-blue/30 transition-colors text-center group cursor-pointer">
                <div
                  className={`w-12 h-12 rounded-xl ${subject.color} flex items-center justify-center mx-auto mb-3 text-xl group-hover:scale-110 transition-transform`}
                >
                  {subject.icon}
                </div>
                <h4 className="text-sm font-semibold text-navy mb-1">{subject.name}</h4>
                <p className="text-xs text-[#666666]">{subject.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustSection />
      <ProductPreview />
      <ModesSection />
      <SubjectsSection />
      <ProofSection />
    </div>
  )
}
