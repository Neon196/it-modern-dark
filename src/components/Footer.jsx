import Link from 'next/link'

const FOOTER_LINKS = {
  services: [
    { name: 'AI Solutions', href: '#services' },
    { name: 'Cloud Integration', href: '#services' },
    { name: 'Cybersecurity', href: '#services' },
    { name: 'Software Development', href: '#services' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg-dark">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.svg" alt="{{COMPANY_NAME}}" width={36} height={36} className="rounded-lg" />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {'{{COMPANY_NAME}}'}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Empowering businesses with innovative technology solutions. Your trusted partner for digital transformation and IT excellence.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href={'mailto:{{EMAIL}}'} className="text-gray-400 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined">mail</span>
              </a>
              <a href={'tel:{{PHONE}}'} className="text-gray-400 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined">call</span>
              </a>
              <a href="#contact" className="text-gray-400 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined">location_on</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-secondary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-secondary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-gray-500">
            &copy; {'{{YEAR}}'} {'{{COMPANY_NAME}}'}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
