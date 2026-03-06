export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] w-full flex-col justify-center overflow-hidden hero-gradient">
      <div className="absolute right-0 top-0 -z-10 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-secondary/15 blur-[120px]" />
      <div className="absolute left-0 bottom-0 -z-10 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/4 rounded-full bg-primary/10 blur-[100px]" />

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-20 text-center lg:px-8">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-wide text-secondary">
            {'{{COMPANY_NAME}}'}
          </span>
        </div>

        <h1 className="font-display mb-8 max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl">
          Next-Gen IT Solutions for Modern Enterprises
        </h1>

        <p className="mb-10 max-w-2xl text-lg text-gray-300 sm:text-xl">
          We deliver cutting-edge technology solutions that drive innovation, enhance security, and accelerate your digital transformation journey.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <a
            href="#services"
            className="flex h-12 min-w-[180px] items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-bg-dark shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:brightness-110"
          >
            Get Started
          </a>
          <a
            href="#contact"
            className="flex h-12 min-w-[180px] items-center justify-center gap-2 rounded-lg border border-secondary/30 bg-secondary/5 px-8 text-base font-bold text-secondary backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-secondary/10 hover:border-secondary hover:text-white"
          >
            <span>Learn More</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}
