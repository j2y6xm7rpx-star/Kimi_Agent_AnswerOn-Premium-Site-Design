import { useState } from 'react'
import { Link } from 'react-router'
import {
  GraduationCap,
  Users,
  BookOpen,
  LayoutGrid,
  BarChart3,
  Settings,
  Plus,
  Search,
  ChevronRight,
  Clock,
  TrendingUp,
  TrendingDown,
  Minus,
  Check,
  Filter,
  Download,
  Calendar,
} from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const tabs = [
  { id: 'classes', label: 'Classes', icon: Users },
  { id: 'homework', label: 'Homework', icon: BookOpen },
  { id: 'seating', label: 'Seating plans', icon: LayoutGrid },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const classes = [
  { name: '10A', students: 28, avgUsage: '78%', weakTopic: 'Algebra', lastActive: '2 min ago', engagement: 'high' },
  { name: '10B', students: 26, avgUsage: '65%', weakTopic: 'Essay writing', lastActive: '15 min ago', engagement: 'medium' },
  { name: '11A', students: 30, avgUsage: '82%', weakTopic: 'Calculus', lastActive: 'Just now', engagement: 'high' },
  { name: '9C', students: 24, avgUsage: '45%', weakTopic: 'Grammar', lastActive: '1 hr ago', engagement: 'low' },
  { name: '9D', students: 25, avgUsage: '58%', weakTopic: 'Forces', lastActive: '30 min ago', engagement: 'medium' },
  { name: '11B', students: 27, avgUsage: '71%', weakTopic: 'Organic chemistry', lastActive: '5 min ago', engagement: 'medium' },
]

const homeworkTasks = [
  { title: 'Quadratic equations', subject: 'Maths', class: '10A', due: 'Tomorrow', completed: 22, total: 28, status: 'active' },
  { title: 'Macbeth analysis', subject: 'English', class: '10B', due: 'In 3 days', completed: 18, total: 26, status: 'active' },
  { title: 'Cell division quiz', subject: 'Biology', class: '11A', due: 'Today', completed: 30, total: 30, status: 'completed' },
  { title: 'Force diagrams', subject: 'Physics', class: '9D', due: 'Next week', completed: 5, total: 25, status: 'active' },
]

const seatingLayout = [
  ['AB', 'JS', 'KM', 'LR', 'DP'],
  ['ME', 'SC', 'WT', 'NG', 'HL'],
  ['EV', '', '', '', ''],
]

const analyticsData = [
  { label: 'Questions asked', value: '1,247', change: '+12%', trend: 'up' },
  { label: 'Active students', value: '184', change: '+5%', trend: 'up' },
  { label: 'Topics mastered', value: '342', change: '-2%', trend: 'down' },
  { label: 'Avg session time', value: '14m', change: '+8%', trend: 'up' },
]

function EngagementBadge({ level }: { level: string }) {
  const styles = {
    high: 'bg-sage-green/10 text-sage-green',
    medium: 'bg-amber-500/10 text-amber-600',
    low: 'bg-rose-500/10 text-rose-600',
  }
  const labels = { high: 'High', medium: 'Medium', low: 'Low' }
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${styles[level as keyof typeof styles]}`}>
      {labels[level as keyof typeof labels]}
    </span>
  )
}

export default function SchoolDashboard() {
  const [activeTab, setActiveTab] = useState('classes')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredClasses = classes.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-ivory pt-20 lg:pt-24">
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary-blue flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
                <span className="font-display text-lg font-bold text-navy">AnswerOn</span>
              </Link>
              <span className="hidden sm:inline text-xs text-[#666666]">Oakwood Academy</span>
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-blue text-white text-xs font-semibold hover:bg-primary-blue/90 transition-colors">
                <Plus className="w-3.5 h-3.5" />
                Invite teachers
              </button>
              <Link
                to="/profile"
                className="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center"
              >
                <span className="text-xs font-semibold text-navy">SM</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-navy text-white'
                  : 'text-navy/60 hover:bg-navy/5'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Classes Tab */}
        {activeTab === 'classes' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-navy">Classes</h2>
                <p className="text-sm text-[#666666]">6 classes • 160 students total</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search classes..."
                    className="pl-9 pr-4 py-2 rounded-xl bg-white border border-black/[0.06] text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:border-primary-blue/30"
                  />
                </div>
                <button className="p-2 rounded-xl bg-white border border-black/[0.06] text-navy/60 hover:bg-navy/5 transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredClasses.map((cls, i) => (
                <SectionReveal key={cls.name} delay={i * 50}>
                  <div className="bg-white rounded-2xl border border-black/[0.06] p-5 hover:border-primary-blue/30 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-navy">Year {cls.name}</h3>
                        <p className="text-sm text-[#666666]">{cls.students} students</p>
                      </div>
                      <EngagementBadge level={cls.engagement} />
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#666666]">Avg usage</span>
                        <span className="font-medium text-navy">{cls.avgUsage}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-navy/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary-blue"
                          style={{ width: cls.avgUsage }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-black/[0.06]">
                      <div>
                        <p className="text-xs text-[#666666]">Weakest topic</p>
                        <p className="text-sm font-medium text-navy">{cls.weakTopic}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-[#666666]">
                        <Clock className="w-3 h-3" />
                        {cls.lastActive}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="w-7 h-7 rounded-full bg-navy/10 border-2 border-white flex items-center justify-center"
                          >
                            <span className="text-[10px] font-semibold text-navy">
                              {String.fromCharCode(64 + i)}
                            </span>
                          </div>
                        ))}
                        <div className="w-7 h-7 rounded-full bg-navy/5 border-2 border-white flex items-center justify-center">
                          <span className="text-[10px] text-navy/60">+{cls.students - 4}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-navy/30 group-hover:text-primary-blue transition-colors" />
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        )}

        {/* Homework Tab */}
        {activeTab === 'homework' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-navy">Homework</h2>
                <p className="text-sm text-[#666666]">4 active assignments</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors">
                <Plus className="w-4 h-4" />
                Create homework
              </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-3">
                {homeworkTasks.map((task, i) => (
                  <SectionReveal key={task.title} delay={i * 50}>
                    <div className="bg-white rounded-2xl border border-black/[0.06] p-5 hover:border-primary-blue/30 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-sm font-semibold text-navy">{task.title}</h4>
                          <p className="text-xs text-[#666666]">
                            {task.subject} • {task.class}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-medium ${
                            task.status === 'completed'
                              ? 'bg-sage-green/10 text-sage-green'
                              : 'bg-amber-500/10 text-amber-600'
                          }`}
                        >
                          {task.status === 'completed' ? 'Completed' : 'Active'}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1.5 text-xs text-[#666666]">
                          <Calendar className="w-3.5 h-3.5" />
                          Due {task.due}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[#666666]">
                          <Users className="w-3.5 h-3.5" />
                          {task.completed}/{task.total} submitted
                        </div>
                      </div>

                      <div className="h-2 rounded-full bg-navy/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary-blue transition-all"
                          style={{ width: `${(task.completed / task.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </SectionReveal>
                ))}
              </div>

              <div className="space-y-4">
                <SectionReveal>
                  <div className="bg-white rounded-2xl border border-black/[0.06] p-5">
                    <h3 className="text-sm font-semibold text-navy mb-4">Homework builder</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Choose subject', done: true },
                        { label: 'Select topic', done: true },
                        { label: 'Set difficulty', done: false },
                        { label: 'Generate questions', done: false },
                        { label: 'Assign to class', done: false },
                      ].map((step) => (
                        <div key={step.label} className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                              step.done ? 'bg-sage-green' : 'bg-navy/10'
                            }`}
                          >
                            {step.done && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className={`text-sm ${step.done ? 'text-navy' : 'text-[#666666]'}`}>
                            {step.label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors">
                      Continue building
                    </button>
                  </div>
                </SectionReveal>
              </div>
            </div>
          </div>
        )}

        {/* Seating Tab */}
        {activeTab === 'seating' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-navy">Seating plans</h2>
                <p className="text-sm text-[#666666]">10A • 28 students</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 rounded-xl bg-white border border-black/[0.06] text-sm text-navy hover:bg-navy/5 transition-colors">
                  Save layout
                </button>
                <button className="px-3 py-2 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors">
                  AI suggest
                </button>
              </div>
            </div>

            <SectionReveal>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-6 lg:p-8">
                <div className="inline-block">
                  <div className="space-y-3">
                    {seatingLayout.map((row, rowIdx) => (
                      <div key={rowIdx} className="flex gap-3">
                        {row.map((seat, seatIdx) => (
                          <div
                            key={seatIdx}
                            className={`w-16 h-16 lg:w-20 lg:h-20 rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
                              seat
                                ? 'bg-navy/5 text-navy hover:bg-primary-blue/10 cursor-move'
                                : 'border-2 border-dashed border-navy/10 text-navy/20'
                            }`}
                          >
                            {seat || '+'}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <div className="inline-block px-8 py-2 rounded-lg bg-navy/5 text-xs text-navy/60">
                      Whiteboard
                    </div>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-navy">Analytics</h2>
                <p className="text-sm text-[#666666]">Last 30 days</p>
              </div>
              <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-black/[0.06] text-sm text-navy hover:bg-navy/5 transition-colors">
                <Download className="w-4 h-4" />
                Export report
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {analyticsData.map((metric, i) => (
                <SectionReveal key={metric.label} delay={i * 50}>
                  <div className="bg-white rounded-2xl border border-black/[0.06] p-5">
                    <p className="text-xs text-[#666666] mb-2">{metric.label}</p>
                    <p className="text-2xl font-bold text-navy mb-2">{metric.value}</p>
                    <div className="flex items-center gap-1">
                      {metric.trend === 'up' ? (
                        <TrendingUp className="w-3.5 h-3.5 text-sage-green" />
                      ) : metric.trend === 'down' ? (
                        <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
                      ) : (
                        <Minus className="w-3.5 h-3.5 text-[#666666]" />
                      )}
                      <span
                        className={`text-xs font-medium ${
                          metric.trend === 'up'
                            ? 'text-sage-green'
                            : metric.trend === 'down'
                            ? 'text-rose-500'
                            : 'text-[#666666]'
                        }`}
                      >
                        {metric.change}
                      </span>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>

            <SectionReveal delay={200}>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-6">
                <h3 className="text-sm font-semibold text-navy mb-6">Weekly engagement by class</h3>
                <div className="space-y-4">
                  {classes.map((cls) => (
                    <div key={cls.name} className="flex items-center gap-4">
                      <span className="w-12 text-sm font-medium text-navy">{cls.name}</span>
                      <div className="flex-1 h-6 bg-navy/5 rounded-lg overflow-hidden">
                        <div
                          className={`h-full rounded-lg ${
                            cls.engagement === 'high'
                              ? 'bg-sage-green'
                              : cls.engagement === 'medium'
                              ? 'bg-primary-blue'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: cls.avgUsage }}
                        />
                      </div>
                      <span className="w-12 text-sm text-[#666666] text-right">{cls.avgUsage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-xl font-semibold text-navy">School settings</h2>
              <p className="text-sm text-[#666666]">Manage your school account</p>
            </div>

            <SectionReveal>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-navy mb-4">General</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-[#666666] mb-1.5">School name</label>
                      <input
                        type="text"
                        defaultValue="Oakwood Academy"
                        className="w-full px-4 py-2.5 rounded-xl bg-navy/5 border border-transparent text-sm text-navy focus:outline-none focus:border-primary-blue/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#666666] mb-1.5">Admin email</label>
                      <input
                        type="email"
                        defaultValue="admin@oakwood.edu"
                        className="w-full px-4 py-2.5 rounded-xl bg-navy/5 border border-transparent text-sm text-navy focus:outline-none focus:border-primary-blue/30"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.06]">
                  <h3 className="text-sm font-semibold text-navy mb-4">Teachers</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'Sarah Mitchell', subject: 'Maths', role: 'Admin' },
                      { name: 'James Porter', subject: 'English', role: 'Teacher' },
                      { name: 'Emily Chen', subject: 'Science', role: 'Teacher' },
                    ].map((teacher) => (
                      <div key={teacher.name} className="flex items-center justify-between p-3 rounded-xl bg-navy/[0.02]">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center">
                            <span className="text-xs font-semibold text-navy">
                              {teacher.name.split(' ').map((n) => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm text-navy">{teacher.name}</p>
                            <p className="text-xs text-[#666666]">{teacher.subject}</p>
                          </div>
                        </div>
                        <span className="text-xs text-[#666666]">{teacher.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        )}
      </div>
    </div>
  )
}
