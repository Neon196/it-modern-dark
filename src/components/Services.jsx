/* {{SERVICES}} */
const SERVICES = [
  {
    icon: 'psychology',
    title: 'AI Solutions',
    description: 'Advanced artificial intelligence integration for predictive analytics and process automation.',
  },
  {
    icon: 'payments',
    title: 'Payment Systems',
    description: 'Secure, scalable, and compliant global payment gateways for enterprise commerce.',
  },
  {
    icon: 'cell_tower',
    title: '5G Infrastructure',
    description: 'Next-generation connectivity deployment ensuring low latency and high throughput.',
  },
  {
    icon: 'cloud_sync',
    title: 'Cloud Integration',
    description: 'Seamless migration strategies and management for AWS, Azure, and Google Cloud.',
  },
  {
    icon: 'shield',
    title: 'Cybersecurity',
    description: 'Comprehensive security protocols to protect your digital assets and infrastructure.',
  },
  {
    icon: 'terminal',
    title: 'Software Development',
    description: 'Custom software engineering and agile development for bespoke business needs.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-bg-dark py-24 lg:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-secondary">
            What We Do
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-gray-400">
            End-to-end technology solutions designed for scale, security, and performance.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border-l-4 border-l-secondary bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                <span className="material-symbols-outlined text-3xl">{service.icon}</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-bg-dark">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
