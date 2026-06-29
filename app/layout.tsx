export const metadata = {
  title: 'EDS Layout Generator',
  description: 'Generate reusable editorial layout systems for brand and editorial design.'
}

import './globals.css'
import Header from '../components/Header'

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <Header />
          <main className="px-6 py-10 max-w-6xl mx-auto">{children}</main>
        </div>
      </body>
    </html>
  )
}
