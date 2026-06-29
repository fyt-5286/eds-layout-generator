'use client'
export default function TemplateCard({ template }: { template: any }){
  return (
    <article className="border p-4 bg-white">
      <h4 className="text-sm font-medium mb-1">{template.name}</h4>
      <div className="text-xs text-eGray-700 mb-2">{template.input.pageType} • {template.input.canvasSize}</div>
      <pre className="text-xs max-h-36 overflow-auto">{JSON.stringify(template.output.layout, null, 2)}</pre>
    </article>
  )
}
