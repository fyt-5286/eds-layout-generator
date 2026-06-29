'use client'
import { useGenerator } from '../components/GeneratorContext'

export default function GeneratorForm(){
  const { input, setInput, result, saveTemplate } = useGenerator()

  const onChange = (k:string, v:any)=> setInput({ [k]: v } as any)

  const onSave = ()=>{
    saveTemplate()
    alert('Saved template to Local Storage')
  }

  return (
    <form className="space-y-4" onSubmit={(e)=>{ e.preventDefault(); /* generation is reactive */ }}>
      <label className="block">
        <div className="text-sm mb-1">Page Type</div>
        <select value={input.pageType} onChange={e=>onChange('pageType', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Brand Playbook</option>
          <option>Shopify Website</option>
          <option>Presentation</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Canvas Size</div>
        <select value={input.canvasSize} onChange={e=>onChange('canvasSize', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>A4 Portrait</option>
          <option>1440 Desktop</option>
          <option>16:9</option>
          <option>Mobile</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Content Density</div>
        <select value={input.contentDensity} onChange={e=>onChange('contentDensity', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Image Quantity</div>
        <select value={input.imageQuantity} onChange={e=>onChange('imageQuantity', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>0</option>
          <option>1</option>
          <option>2+</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Image Role</div>
        <select value={input.imageRole} onChange={e=>onChange('imageRole', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Hero</option>
          <option>Support</option>
          <option>Background</option>
        </select>
      </label>

      <label className="block">
        <div className="text-sm mb-1">Brand Tone</div>
        <input value={input.brandTone} onChange={e=>onChange('brandTone', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm" />
      </label>

      <label className="block">
        <div className="text-sm mb-1">Output Target</div>
        <select value={input.outputTarget} onChange={e=>onChange('outputTarget', e.target.value)} className="w-full border px-3 py-2 bg-white text-sm">
          <option>Design</option>
          <option>Codex</option>
        </select>
      </label>

      <div className="flex gap-3">
        <button type="submit" className="px-4 py-2 border">Generate</button>
        <button type="button" onClick={onSave} className="px-4 py-2 border bg-white">Save as Template</button>
      </div>

      {result && result.layout && (
        <div className="mt-4 p-4 border bg-white">
          <h4 className="text-sm font-medium mb-2">Preview</h4>
          <pre className="text-xs text-eGray-700">{JSON.stringify(result.layout, null, 2)}</pre>
        </div>
      )}
    </form>
  )
}
