'use client'
export default function PromptOutput({ prompt }: { prompt: string }){
  return (
    <div className="mt-3">
      <h5 className="text-sm font-medium mb-2">AI Prompt</h5>
      <textarea readOnly value={prompt} className="w-full h-40 text-xs p-3 border" />
    </div>
  )
}
