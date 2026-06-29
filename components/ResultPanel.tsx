'use client'
import PromptOutput from './PromptOutput'
import { useGenerator } from './GeneratorContext'

export default function ResultPanel(){
  const { result } = useGenerator()
  const layoutResult = result.layout
  const prompt = result.prompt

  if(!layoutResult) return <div className="text-eGray-500">Generate a layout to see recommendations.</div>

  return (
    <div className="space-y-4 p-4 border bg-white">
      <div className="text-sm">
        <div><strong>Recommended Grid:</strong> {layoutResult.columns} columns</div>
        <div><strong>Margin:</strong> {layoutResult.margin}</div>
        <div><strong>Gutter:</strong> {layoutResult.gutter}</div>
        <div><strong>Content Width:</strong> {layoutResult.contentWidth}</div>
        <div><strong>Typography Scale:</strong> {layoutResult.typographyScale}</div>
        <div><strong>Image-text Ratio:</strong> {layoutResult.imageTextRatio}</div>
        <div><strong>Layout Pattern:</strong> {layoutResult.pattern}</div>
        <div><strong>Spacing Rules:</strong> {layoutResult.spacingRules}</div>
        <div><strong>Layout Principle:</strong> {layoutResult.principle}</div>
      </div>

      <PromptOutput prompt={prompt} />

      <div className="flex gap-3">
        <button className="px-3 py-1 border" onClick={()=>navigator.clipboard.writeText(prompt)}>Copy Prompt</button>
      </div>
    </div>
  )
}
