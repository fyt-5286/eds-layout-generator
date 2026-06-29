import { useEffect, useState } from 'react'
import TemplateCard from '../../components/TemplateCard'
import { loadTemplates } from '../../lib/storage'

export default function TemplatesPage(){
  const [templates, setTemplates] = useState<any[]>([])
  useEffect(()=>{
    setTemplates(loadTemplates())
  },[])

  return (
    <section>
      <h2 className="text-2xl font-thin mb-6">Template Library</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.length === 0 && <p className="text-eGray-500">No saved templates — use the generator to save templates.</p>}
        {templates.map(t => <TemplateCard key={t.id} template={t} />)}
      </div>
    </section>
  )
}
