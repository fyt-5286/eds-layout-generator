import Link from 'next/link'

export default function Header(){
  return (
    <header className="py-6 border-b hr-thin bg-offwhite">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div>
          <Link href="/"><a className="text-lg font-light">EDS Layout Generator</a></Link>
        </div>
        <nav className="flex gap-4 text-sm">
          <Link href="/generator"><a className="text-eGray-700">Generator</a></Link>
          <Link href="/templates"><a className="text-eGray-700">Templates</a></Link>
          <Link href="/rules"><a className="text-eGray-700">Rules</a></Link>
        </nav>
      </div>
    </header>
  )
}
