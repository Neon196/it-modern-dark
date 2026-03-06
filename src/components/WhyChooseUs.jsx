/* {{WHY_CHOOSE_US}} */
const WHY_CHOOSE_US = [
  {
    icon: 'speed',
    title: 'Rapid Delivery',
    description: 'Agile methodology ensures fast turnaround without compromising quality.',
  },
  {
    icon: 'lock',
    title: 'Enterprise Security',
    description: 'Bank-grade security protocols protecting your data and infrastructure.',
  },
  {
    icon: 'support_agent',
    title: '24/7 Support',
    description: 'Round-the-clock monitoring and dedicated support for all clients.',
  },
  {
    icon: 'trending_up',
    title: 'Proven Results',
    description: 'Track record of delivering measurable business outcomes for 500+ clients.',
  },
  {
    icon: 'groups',
    title: 'Expert Team',
    description: 'Certified professionals with deep expertise across all major platforms.',
  },
  {
    icon: 'tune',
    title: 'Custom Solutions',
    description: 'Tailored approaches that fit your unique business requirements and goals.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-card-dark py-24 lg:py-32 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-secondary">
            Why Us
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Choose {'{{COMPANY_NAME}}'}
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-gray-400">
            We combine deep technical expertise with a client-first approach to deliver exceptional results.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center text-center rounded-xl border border-white/10 bg-bg-dark/50 p-8 transition-all hover:border-secondary/30 hover:bg-bg-dark"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary transition-all group-hover:scale-110 group-hover:bg-secondary group-hover:text-white">
                <span className="material-symbols-outlined text-[28px]">{item.icon}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
