import GeneratorForm from '../../components/GeneratorForm'
import ResultPanel from '../../components/ResultPanel'

export default function GeneratorPage(){
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-thin mb-4">Layout Generator</h2>
        <GeneratorForm />
      </div>
      <div>
        <h2 className="text-2xl font-thin mb-4">Result</h2>
        <ResultPanel />
      </div>
    </section>
  )
}
