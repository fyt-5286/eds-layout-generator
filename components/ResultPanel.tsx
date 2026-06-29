'use client'
import { useState, useEffect } from 'react'
import PromptOutput from './PromptOutput'
import { generateLayout } from '../lib/generateLayout'
import { generatePrompt } from '../lib/generatePrompt'

export default function ResultPanel(){
  const [inputPreview, setInputPreview] = useState<any>(null)
  const [layoutResult, setLayoutResult] = useState<any>(null)
  const [prompt, setPrompt] = useState('')

  useEffect(()=>{
    // listen to custom event fired by GeneratorForm when generating (simple approach)
    const handler = (e:any)=>{
      const s = e.detail
      const layout = generateLayout(s)
      const p = generatePrompt(s, layout)
      setInputPreview(s)
      setLayoutResult(layout)
      setPrompt(p)
    }
    window.addEventListener('eds:generate', handler)
    return ()=> window.removeEventListener('eds:generate', handler)
  },[])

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
