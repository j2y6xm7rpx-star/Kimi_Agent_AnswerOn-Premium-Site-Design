import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

const faqs = [
  {
    question: 'Is AnswerOn for GCSE and KS3 students?',
    answer: 'Yes. AnswerOn is designed specifically for students in Years 7–11. The content, language, and examples are all aligned with the UK curriculum at those levels. We cover GCSE and KS3 topics across all major subjects.',
  },
  {
    question: 'Can schools use AnswerOn?',
    answer: 'Absolutely. We have a dedicated School plan that gives every student Pro access while providing teachers with homework builders, analytics dashboards, seating plans, and admin controls. Schools can manage multiple classes and teachers from one account.',
  },
  {
    question: 'Does it explain methods first, before giving answers?',
    answer: 'That is the core of AnswerOn. Our AI is trained to guide students through the method step by step, asking questions along the way. It will not just give you the final answer—it helps you understand how to get there.',
  },
  {
    question: 'Can students use it on mobile?',
    answer: 'Yes. AnswerOn is fully responsive and works beautifully on phones, tablets, and desktops. The mobile experience is designed to feel just as calm and focused as the desktop version.',
  },
  {
    question: 'Is AnswerOn safe for students?',
    answer: 'Safety is built in from the ground up. We do not allow the AI to write full essays or give direct answers without explanation. Content is filtered, teacher oversight is available on school plans, and we never share student data with third parties.',
  },
  {
    question: 'What subjects does AnswerOn cover?',
    answer: 'We currently cover Maths, English, Biology, Chemistry, Physics, History, and Geography. Each subject has its own specialised AI behaviour—Maths shows working, English helps with structure, Sciences use analogies, and History focuses on sources and evaluation.',
  },
  {
    question: 'How is this different from ChatGPT?',
    answer: 'AnswerOn is built specifically for education. It will not write your essay for you. It explains step by step, checks your understanding, tracks your weaknesses, and has Relax and Focus modes designed for studying—not general chat.',
  },
  {
    question: 'What is Relax mode?',
    answer: 'Relax mode is a calmer way to study. It softens colours, slows animations, and can include optional background audio cues. It is designed for students who find normal study apps too stressful or overwhelming.',
  },
  {
    question: 'Can teachers see what students are asking?',
    answer: 'On the School plan, teachers can see aggregated analytics about class usage, common weak topics, and engagement levels. Individual student conversations are private by default, but schools can enable oversight if needed.',
  },
  {
    question: 'How much does it cost?',
    answer: 'AnswerOn is free for 10 questions per day. Pro is £4.99/month for unlimited questions and extra features. School pricing is custom based on the number of students—contact us for a quote.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-ivory pt-28 lg:pt-36 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        {/* Header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-[64px] font-semibold text-navy leading-tight tracking-tight mb-4">
              Questions? We have answers.
            </h1>
            <p className="text-lg text-[#666666] max-w-xl mx-auto">
              Everything you need to know about AnswerOn. If you cannot find what you are looking for, contact us.
            </p>
          </div>
        </SectionReveal>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <SectionReveal key={i} delay={i * 30}>
              <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-navy/[0.01] transition-colors"
                >
                  <span className="text-sm lg:text-base font-medium text-navy pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-navy/40 shrink-0 transition-transform ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm lg:text-base text-[#666666] leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Contact */}
        <SectionReveal>
          <div className="text-center mt-16">
            <p className="text-[#666666] mb-4">Still have questions?</p>
            <a
              href="mailto:hello@answeron.co.uk"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary-blue text-white font-semibold hover:bg-primary-blue/90 transition-colors"
            >
              Contact us at hello@answeron.co.uk
            </a>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
