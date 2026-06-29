import './globals.css'
import Header from '../components/Header'
import { GeneratorProvider } from '../components/GeneratorContext'

export const metadata = {
  title: 'EDS Layout Generator',
  description: 'Generate reusable editorial layout systems for brand and editorial design.'
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <Header />
          <main className="px-6 py-10 max-w-6xl mx-auto">
            <GeneratorProvider>
              {children}
            </GeneratorProvider>
          </main>
        </div>
      </body>
    </html>
  )
}
