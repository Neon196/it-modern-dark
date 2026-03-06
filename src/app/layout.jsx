import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

export const metadata = {
  title: '{{COMPANY_NAME}} - Next-Gen IT Solutions for Modern Enterprises',
  description: '{{COMPANY_NAME}} delivers cutting-edge IT solutions including cloud integration, cybersecurity, AI, and custom software development for modern enterprises.',
  keywords: ['IT Services', 'Technology', 'Cloud Solutions', 'Cybersecurity'],
  authors: [{ name: '{{COMPANY_NAME}}' }],
  openGraph: {
    title: '{{COMPANY_NAME}} - Next-Gen IT Solutions for Modern Enterprises',
    description: '{{COMPANY_NAME}} delivers cutting-edge IT solutions including cloud integration, cybersecurity, AI, and custom software development for modern enterprises.',
    type: 'website',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="anonymous" href="https://fonts.gstatic.com" rel="preconnect" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-bg-dark text-white font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
