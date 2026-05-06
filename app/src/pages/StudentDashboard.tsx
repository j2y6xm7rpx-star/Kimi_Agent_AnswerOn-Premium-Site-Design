import { useState } from 'react'
import { Link } from 'react-router'
import {
  GraduationCap,
  Flame,
  MessageCircle,
  Send,
  BookOpen,
  Brain,
  Zap,
  Moon,
  Sun,
  Heart,
  Target,
  Trophy,
  History,
  ChevronRight,
  Plus,
  Sparkles,
} from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const subjects = [
  { name: 'Maths', icon: '∫', color: 'bg-primary-blue/10 text-primary-blue', progress: 75, weak: 'Quadratic equations', desc: 'Numbers, algebra, geometry' },
  { name: 'English', icon: '✎', color: 'bg-amber-500/10 text-amber-600', progress: 62, weak: 'Essay structure', desc: 'Literature, language, writing' },
  { name: 'Biology', icon: '⚗', color: 'bg-sage-green/10 text-sage-green', progress: 48, weak: 'Cell division', desc: 'Living organisms, genetics' },
  { name: 'Chemistry', icon: '⚛', color: 'bg-purple-500/10 text-purple-600', progress: 55, weak: 'Moles', desc: 'Elements, compounds, reactions' },
  { name: 'Physics', icon: '⛭', color: 'bg-cyan-500/10 text-cyan-600', progress: 40, weak: 'Forces', desc: 'Motion, energy, waves' },
  { name: 'History', icon: '⌛', color: 'bg-rose-500/10 text-rose-600', progress: 70, weak: 'Source analysis', desc: 'Events, sources, evaluation' },
  { name: 'Geography', icon: '❁', color: 'bg-emerald-500/10 text-emerald-600', progress: 60, weak: 'Case studies', desc: 'Places, processes, maps' },
]

const chatMessages = [
  {
    type: 'ai',
    text: "Hi! I'm your calm maths tutor. Ask me anything—I'll walk you through it step by step.",
  },
  { type: 'user', text: 'How do I solve 3x + 7 = 22?' },
  {
    type: 'ai',
    text: "Let's do this together. First, what do you think we should do to isolate the 3x?",
  },
  { type: 'user', text: 'Subtract 7 from both sides?' },
  {
    type: 'ai',
    text: "Exactly! 3x = 15. Now, what's the next step to find x?",
  },
]

const quickQuestions = [
  'Explain Pythagoras',
  'How do I balance this equation?',
  'Help me plan this essay',
  'What causes photosynthesis?',
]

const tools = [
  { name: 'Relax mode', icon: Moon, desc: 'Softer colours, calmer pace', color: 'bg-primary-blue/10 text-primary-blue' },
  { name: 'Focus mode', icon: Sun, desc: 'Hide distractions, deep work', color: 'bg-amber-500/10 text-amber-600' },
  { name: 'Weaknesses', icon: Target, desc: 'Topics you find hardest', color: 'bg-rose-500/10 text-rose-600' },
  { name: 'Flashcards', icon: Zap, desc: 'Quick revision cards', color: 'bg-purple-500/10 text-purple-600' },
  { name: 'Daily challenge', icon: Trophy, desc: 'One question every day', color: 'bg-sage-green/10 text-sage-green' },
  { name: 'Question history', icon: History, desc: 'Everything you asked', color: 'bg-cyan-500/10 text-cyan-600' },
]

export default function StudentDashboard() {
  const [activeSubject, setActiveSubject] = useState('Maths')
  const [input, setInput] = useState('')
  const [relaxOn, setRelaxOn] = useState(true)

  const subject = subjects.find((s) => s.name === activeSubject) || subjects[0]

  return (
    <div className="min-h-screen bg-ivory pt-20 lg:pt-24">
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary-blue flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold text-navy">AnswerOn</span>
            </Link>

            <div className="flex items-center gap-3 lg:gap-5">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10">
                <Flame className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-semibold text-amber-600">3 day streak</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-blue/10">
                <MessageCircle className="w-4 h-4 text-primary-blue" />
                <span className="text-xs font-semibold text-primary-blue">10 left today</span>
              </div>
              <Link
                to="/profile"
                className="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center hover:bg-navy/20 transition-colors"
              >
                <span className="text-xs font-semibold text-navy">JD</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left sidebar - subjects */}
          <div className="lg:col-span-3 space-y-4">
            <SectionReveal>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-4">
                <h3 className="text-sm font-semibold text-navy mb-3 px-1">Subjects</h3>
                <div className="space-y-1.5">
                  {subjects.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => setActiveSubject(s.name)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left ${
                        activeSubject === s.name
                          ? 'bg-navy/5 border border-navy/10'
                          : 'hover:bg-navy/[0.02]'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg ${s.color} flex items-center justify-center text-sm shrink-0`}>
                        {s.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-navy">{s.name}</span>
                          <span className="text-xs text-[#666666]">{s.progress}%</span>
                        </div>
                        <div className="mt-1 h-1 rounded-full bg-navy/5 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary-blue transition-all"
                            style={{ width: `${s.progress}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={100}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-4">
                <h3 className="text-sm font-semibold text-navy mb-3 px-1">Quick actions</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-navy hover:bg-navy/[0.02] transition-colors text-left">
                    <BookOpen className="w-4 h-4 text-primary-blue" />
                    Continue last topic
                  </button>
                  <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-navy hover:bg-navy/[0.02] transition-colors text-left">
                    <Brain className="w-4 h-4 text-sage-green" />
                    Start revision session
                  </button>
                  <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-navy hover:bg-navy/[0.02] transition-colors text-left">
                    <Heart className="w-4 h-4 text-rose-500" />
                    Take a calm break
                  </button>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={150}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-4">
                <h3 className="text-sm font-semibold text-navy mb-3 px-1">Study tools</h3>
                <div className="grid grid-cols-2 gap-2">
                  {tools.map((tool) => (
                    <button
                      key={tool.name}
                      onClick={() => {
                        if (tool.name === 'Relax mode') setRelaxOn(!relaxOn)
                      }}
                      className={`p-3 rounded-xl border transition-all text-left ${
                        tool.name === 'Relax mode' && relaxOn
                          ? 'border-primary-blue/30 bg-primary-blue/5'
                          : 'border-transparent hover:bg-navy/[0.02]'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg ${tool.color} flex items-center justify-center mb-2`}>
                        <tool.icon className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-xs font-medium text-navy">{tool.name}</p>
                      <p className="text-[10px] text-[#666666] mt-0.5">{tool.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Main chat area */}
          <div className="lg:col-span-6">
            <SectionReveal>
              <div className="bg-white rounded-2xl border border-black/[0.06] flex flex-col h-[calc(100vh-140px)] lg:h-[calc(100vh-160px)]">
                {/* Chat header */}
                <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${subject.color} flex items-center justify-center text-sm`}>
                      {subject.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-navy">{subject.name} AI</h3>
                      <p className="text-xs text-[#666666]">Ask a question and I'll walk you through it step by step.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#666666]">Relax</span>
                    <button
                      onClick={() => setRelaxOn(!relaxOn)}
                      className={`w-9 h-5 rounded-full transition-colors relative ${
                        relaxOn ? 'bg-primary-blue' : 'bg-navy/10'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                          relaxOn ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : ''}`}
                    >
                      {msg.type === 'ai' && (
                        <div className="w-7 h-7 rounded-full bg-primary-blue/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Sparkles className="w-3.5 h-3.5 text-primary-blue" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.type === 'ai'
                            ? 'bg-navy/5 text-navy/90 rounded-tl-none'
                            : 'bg-primary-blue text-white rounded-tr-none'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick questions */}
                <div className="px-5 py-2 flex flex-wrap gap-2">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => setInput(q)}
                      className="px-3 py-1.5 rounded-lg bg-navy/5 text-xs text-navy/70 hover:bg-navy/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-black/[0.06]">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask a question..."
                      className="flex-1 bg-navy/5 rounded-xl px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                    />
                    <button className="w-10 h-10 rounded-xl bg-primary-blue flex items-center justify-center shrink-0 hover:bg-primary-blue/90 transition-colors">
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <p className="text-xs text-[#666666] mt-2 text-center">
                    AnswerOn explains methods first, then answers—so you actually learn.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right sidebar - stats */}
          <div className="lg:col-span-3 space-y-4">
            <SectionReveal>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-4">
                <h3 className="text-sm font-semibold text-navy mb-3">Today's progress</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#666666]">Questions asked</span>
                      <span className="text-xs font-semibold text-navy">7 / 10</span>
                    </div>
                    <div className="h-2 rounded-full bg-navy/5 overflow-hidden">
                      <div className="h-full rounded-full bg-primary-blue" style={{ width: '70%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#666666]">Topics covered</span>
                      <span className="text-xs font-semibold text-navy">3</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex-1 h-1.5 rounded-full bg-sage-green" />
                      ))}
                      {[1, 2].map((i) => (
                        <div key={i} className="flex-1 h-1.5 rounded-full bg-navy/5" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-black/[0.06]">
                  <Link
                    to="/pricing"
                    className="flex items-center justify-between text-sm text-primary-blue hover:text-primary-blue/80 transition-colors"
                  >
                    <span>Upgrade to Pro for unlimited</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={100}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-4">
                <h3 className="text-sm font-semibold text-navy mb-3">Weak topics</h3>
                <div className="space-y-2">
                  {subjects
                    .filter((s) => s.progress < 60)
                    .slice(0, 3)
                    .map((s) => (
                      <div key={s.name} className="flex items-center gap-3 p-2 rounded-xl bg-navy/[0.02]">
                        <div className={`w-7 h-7 rounded-lg ${s.color} flex items-center justify-center text-xs`}>
                          {s.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-navy">{s.weak}</p>
                          <p className="text-[10px] text-[#666666]">{s.name}</p>
                        </div>
                        <button className="p-1.5 rounded-lg bg-primary-blue/10 text-primary-blue hover:bg-primary-blue/20 transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={150}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-4">
                <h3 className="text-sm font-semibold text-navy mb-3">Recent activity</h3>
                <div className="space-y-3">
                  {[
                    { action: 'Asked about quadratic equations', subject: 'Maths', time: '2 min ago' },
                    { action: 'Revised cell structure', subject: 'Biology', time: '1 hr ago' },
                    { action: 'Practised essay planning', subject: 'English', time: '3 hr ago' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-blue mt-2 shrink-0" />
                      <div>
                        <p className="text-xs text-navy">{item.action}</p>
                        <p className="text-[10px] text-[#666666]">
                          {item.subject} • {item.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-3 py-2 rounded-xl text-xs font-medium text-primary-blue hover:bg-primary-blue/5 transition-colors">
                  View full history
                </button>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </div>
  )
}
