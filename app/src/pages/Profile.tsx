import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Camera, Shield, Moon, Volume2 } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <Link to="/student" className="inline-flex items-center gap-2 text-sm text-[#666666] hover:text-navy transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to dashboard
        </Link>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-black/[0.06] p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-navy/10 flex items-center justify-center mx-auto mb-4 relative">
                <span className="text-2xl font-bold text-navy">JD</span>
                <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary-blue flex items-center justify-center">
                  <Camera className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
              <h2 className="text-lg font-semibold text-navy">Jamie Davies</h2>
              <p className="text-sm text-[#666666]">Year 10 • Oakwood Academy</p>
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-blue/10">
                <span className="text-xs font-medium text-primary-blue">Pro member</span>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-2xl border border-black/[0.06] p-2">
              {[
                { id: 'profile', label: 'Profile' },
                { id: 'settings', label: 'Settings' },
                { id: 'notifications', label: 'Notifications' },
                { id: 'privacy', label: 'Privacy' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    activeTab === tab.id ? 'bg-navy/5 text-navy font-medium' : 'text-[#666666] hover:bg-navy/[0.02]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-9">
            <SectionReveal>
              <div className="bg-white rounded-2xl border border-black/[0.06] p-6 lg:p-8">
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-navy">Profile information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-[#666666] mb-1.5">First name</label>
                        <input type="text" defaultValue="Jamie" className="w-full px-4 py-2.5 rounded-xl bg-navy/5 border border-transparent text-sm text-navy focus:outline-none focus:border-primary-blue/30" />
                      </div>
                      <div>
                        <label className="block text-xs text-[#666666] mb-1.5">Last name</label>
                        <input type="text" defaultValue="Davies" className="w-full px-4 py-2.5 rounded-xl bg-navy/5 border border-transparent text-sm text-navy focus:outline-none focus:border-primary-blue/30" />
                      </div>
                      <div>
                        <label className="block text-xs text-[#666666] mb-1.5">Email</label>
                        <input type="email" defaultValue="jamie@oakwood.edu" className="w-full px-4 py-2.5 rounded-xl bg-navy/5 border border-transparent text-sm text-navy focus:outline-none focus:border-primary-blue/30" />
                      </div>
                      <div>
                        <label className="block text-xs text-[#666666] mb-1.5">Year group</label>
                        <input type="text" defaultValue="Year 10" className="w-full px-4 py-2.5 rounded-xl bg-navy/5 border border-transparent text-sm text-navy focus:outline-none focus:border-primary-blue/30" />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-navy">Preferences</h3>
                    <div className="space-y-4">
                      {[
                        { icon: Moon, label: 'Dark mode', desc: 'Use dark theme', active: false },
                        { icon: Volume2, label: 'Sound effects', desc: 'Play sounds for notifications', active: true },
                      ].map((setting) => (
                        <div key={setting.label} className="flex items-center justify-between p-4 rounded-xl bg-navy/[0.02]">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center">
                              <setting.icon className="w-4 h-4 text-navy/60" />
                            </div>
                            <div>
                              <p className="text-sm text-navy">{setting.label}</p>
                              <p className="text-xs text-[#666666]">{setting.desc}</p>
                            </div>
                          </div>
                          <button className={`w-11 h-6 rounded-full relative transition-colors ${setting.active ? 'bg-primary-blue' : 'bg-navy/10'}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${setting.active ? 'translate-x-5' : 'translate-x-0'}`} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-navy">Notification preferences</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Daily study reminder', desc: 'Remind me to study at 7 PM', active: true },
                        { label: 'Streak alerts', desc: 'Notify when I am about to lose my streak', active: true },
                        { label: 'New features', desc: 'Tell me about new subjects and tools', active: false },
                        { label: 'Homework deadlines', desc: 'Remind me before homework is due', active: true },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-navy/[0.02]">
                          <div>
                            <p className="text-sm text-navy">{item.label}</p>
                            <p className="text-xs text-[#666666]">{item.desc}</p>
                          </div>
                          <button className={`w-11 h-6 rounded-full relative transition-colors ${item.active ? 'bg-primary-blue' : 'bg-navy/10'}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${item.active ? 'translate-x-5' : 'translate-x-0'}`} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'privacy' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-navy">Privacy & safety</h3>
                    <div className="space-y-4">
                      {[
                        { icon: Shield, label: 'Share usage data', desc: 'Help improve AnswerOn with anonymised data', active: true },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-navy/[0.02]">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center">
                              <item.icon className="w-4 h-4 text-navy/60" />
                            </div>
                            <div>
                              <p className="text-sm text-navy">{item.label}</p>
                              <p className="text-xs text-[#666666]">{item.desc}</p>
                            </div>
                          </div>
                          <button className={`w-11 h-6 rounded-full relative transition-colors ${item.active ? 'bg-primary-blue' : 'bg-navy/10'}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${item.active ? 'translate-x-5' : 'translate-x-0'}`} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-black/[0.06]">
                      <button className="text-sm text-rose-500 hover:text-rose-600 transition-colors">
                        Delete my account
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-black/[0.06] flex justify-end">
                  <button className="px-6 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-colors">
                    Save changes
                  </button>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </div>
  )
}
