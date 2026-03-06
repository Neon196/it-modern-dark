export default function About() {
  return (
    <section id="about" className="relative bg-bg-dark py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-secondary">
              About Us
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {'{{COMPANY_NAME}}'}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              With over a decade of experience in enterprise IT, we partner with businesses to modernize their technology infrastructure. Our team of certified experts specializes in cloud migration, cybersecurity, AI integration, and custom software development — delivering solutions that scale with your ambitions.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <div className="font-display text-3xl font-extrabold text-primary">10+</div>
                <div className="mt-1 text-sm text-gray-400">Years Experience</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-primary">500+</div>
                <div className="mt-1 text-sm text-gray-400">Projects Delivered</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-primary">99%</div>
                <div className="mt-1 text-sm text-gray-400">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-card-dark">
              <div className="flex h-full items-center justify-center">
                <span className="material-symbols-outlined text-[120px] text-secondary/20">
                  developer_board
                </span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-xl border border-white/10 bg-bg-dark/90 p-4 backdrop-blur-md shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                  <span className="material-symbols-outlined text-secondary">verified</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Trusted Partner</div>
                  <div className="text-xs text-gray-400">ISO 27001 Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
