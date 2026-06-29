'use client'
import { useState } from 'react'
import { generateLayout } from '../lib/generateLayout'
import { generatePrompt } from '../lib/generatePrompt'
import { saveTemplate } from '../lib/storage'

const defaultState = {
  pageType: 'Brand Playbook',
  canvasSize: 'A4 Portrait',
  contentDensity: 'Low',
  imageQuantity: '1',
  imageRole: 'Hero',
  brandTone: 'Neutral',
  outputTarget: 'Design'
}

export default function GeneratorForm(){
  const [state, setState] = useState(defaultState)
  const [result, setResult] = useState<any>(null)

  const onChange = (k:string, v:any)=> setState(prev=>({ ...prev, [k]: v }))

  const onGenerate = ()=>{
    const layout = generateLayout(state)
    const prompt = generatePrompt(state, layout)
    setResult({ layout, prompt })
  }

  const onSave = ()=>{
    if(!result) return
    saveTemplate({ id: Date.now().toString(), name: `${state.pageType} — ${state.canvasSize}`, input: state, output: result })
    alert('Saved template to Local Storage')
  }

  return (
    <form className="space-y-4" onSubmit={(e)=>{ e.preventDefault(); onGenerate() }}>
      <label className="block">
        <div className="text-sm mb-1">Page Type</div>
        <select value={state.pageType} onChange={e=>onChange('pageType', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Brand Playbook</option>
          <option>Shopify Website</option>
          <option>Presentation</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Canvas Size</div>
        <select value={state.canvasSize} onChange={e=>onChange('canvasSize', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>A4 Portrait</option>
          <option>1440 Desktop</option>
          <option>16:9</option>
          <option>Mobile</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Content Density</div>
        <select value={state.contentDensity} onChange={e=>onChange('contentDensity', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Image Quantity</div>
        <select value={state.imageQuantity} onChange={e=>onChange('imageQuantity', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>0</option>
          <option>1</option>
          <option>2+</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Image Role</div>
        <select value={state.imageRole} onChange={e=>onChange('imageRole', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Hero</option>
          <option>Support</option>
          <option>Background</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Brand Tone</div>
        <input value={state.brandTone} onChange={e=>onChange('brandTone', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm" />
      </label>

      <label className="block">
        <div className="text-sm mb-1">Output Target</div>
        <select value={state.outputTarget} onChange={e=>onChange('outputTarget', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Design</option>
          <option>Codex</option>
        </select>
      </label>

      <div className="flex gap-3">
        <button type="submit" className="px-4 py-2 border">Generate</button>
        <button type="button" onClick={onSave} className="px-4 py-2 border bg-white">Save as Template</button>
      </div>

      {result && (
        <div className="mt-4 p-4 border bg-white">
          <h4 className="text-sm font-medium mb-2">Preview</h4>
          <pre className="text-xs text-eGray-700">{JSON.stringify(result.layout, null, 2)}</pre>
        </div>
      )}
    </form>
  )
}
