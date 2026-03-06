export default function CTA() {
  return (
    <section className="relative bg-bg-dark py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 translate-x-1/2 rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute left-0 top-1/2 h-[300px] w-[300px] -translate-y-1/2 -translate-x-1/2 rounded-full bg-primary/10 blur-[80px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Ready to Transform Your Business?
        </h2>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-gray-300">
          Let&apos;s discuss how {'{{COMPANY_NAME}}'} can help you achieve your technology goals. Get in touch for a free consultation.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <a
            href="#contact"
            className="flex h-12 min-w-[200px] items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-bg-dark shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:brightness-110"
          >
            {'{{CTA_PRIMARY}}'}
          </a>
          <a
            href={'mailto:{{EMAIL}}'}
            className="flex h-12 min-w-[200px] items-center justify-center gap-2 rounded-lg border border-white/20 px-8 text-base font-bold text-white transition-all hover:-translate-y-1 hover:border-white/40"
          >
            <span className="material-symbols-outlined text-[20px]">mail</span>
            {'{{EMAIL}}'}
          </a>
        </div>
      </div>
    </section>
  )
}
