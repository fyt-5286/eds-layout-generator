export default function Home(){
  return (
    <section className="max-w-3xl mx-auto text-center py-24">
      <h1 className="text-4xl font-thin mb-4">EDS Layout Generator</h1>
      <p className="text-eGray-700 mb-8">Generate reusable editorial layout systems for brand, website, packaging and presentation design.</p>
      <div className="flex justify-center gap-4">
        <a href="/generator" className="px-6 py-2 border border-black rounded-sm text-sm">Start Generating</a>
        <a href="/templates" className="px-6 py-2 border border-gray-300 rounded-sm text-sm">View Templates</a>
      </div>
    </section>
  )
}
