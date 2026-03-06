'use client'

import { useState } from 'react'

/* {{FAQ}} */
const FAQ_ITEMS = [
  {
    question: 'What industries do you serve?',
    answer: 'We serve a wide range of industries including banking & finance, healthcare, telecom, retail, government, and manufacturing. Our solutions are tailored to meet the specific compliance and operational needs of each sector.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on scope and complexity. A typical engagement ranges from 4-12 weeks for standard implementations, while enterprise-scale projects may take 3-6 months. We provide detailed timelines during the discovery phase.',
  },
  {
    question: 'Do you offer ongoing support after launch?',
    answer: 'Yes, we offer 24/7 monitoring and support packages. Our team provides continuous maintenance, performance optimization, and dedicated account management to ensure your systems run smoothly.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer flexible pricing including fixed-price projects, time-and-materials engagements, and retainer-based partnerships. Contact us for a custom quote tailored to your requirements and budget.',
  },
  {
    question: 'How do you ensure data security?',
    answer: 'Security is built into every layer of our solutions. We follow industry best practices including encryption at rest and in transit, regular security audits, compliance with SOC 2 and ISO 27001 standards, and continuous vulnerability monitoring.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative bg-card-dark py-24 lg:py-32 border-t border-white/5">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-secondary">
            FAQ
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-bg-dark/50 overflow-hidden transition-colors hover:border-white/20"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-display font-semibold text-white pr-4">
                  {item.question}
                </span>
                <span
                  className={`material-symbols-outlined text-secondary shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-sm leading-relaxed text-gray-400">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
