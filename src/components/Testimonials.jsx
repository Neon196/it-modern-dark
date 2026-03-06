'use client'

import { useState } from 'react'

/* {{TESTIMONIALS}} */
const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'CTO, Finova Inc.',
    quote: 'They transformed our entire infrastructure in just 3 months. The team is incredibly skilled and responsive.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'VP Engineering, DataStream',
    quote: 'Outstanding cloud migration. Zero downtime, on budget, and ahead of schedule. Highly recommend their services.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'CEO, HealthBridge',
    quote: 'Their AI solution increased our diagnostic accuracy by 40%. A true technology partner that delivers results.',
    rating: 5,
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`material-symbols-outlined text-[18px] ${
            i < rating ? 'text-primary' : 'text-gray-600'
          }`}
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          star
        </span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section id="testimonials" className="relative bg-bg-dark py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-secondary">
            Testimonials
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-2xl border border-white/10 bg-card-dark p-8 sm:p-12">
            <span className="absolute top-6 left-8 font-display text-6xl leading-none text-secondary/20">
              &ldquo;
            </span>
            <div className="relative">
              <p className="text-lg leading-relaxed text-gray-300 sm:text-xl">
                {TESTIMONIALS[active].quote}
              </p>
              <div className="mt-8 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-white">
                    {TESTIMONIALS[active].name}
                  </div>
                  <div className="text-sm text-gray-400">
                    {TESTIMONIALS[active].role}
                  </div>
                </div>
                <StarRating rating={TESTIMONIALS[active].rating} />
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === active
                    ? 'w-8 bg-secondary'
                    : 'w-2.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Show testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
