'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { generateLayout } from '../lib/generateLayout'
import { generatePrompt } from '../lib/generatePrompt'
import { saveTemplate as storageSaveTemplate, loadTemplates } from '../lib/storage'

export type GeneratorInput = {
  pageType: string
  canvasSize: string
  contentDensity: string
  imageQuantity: string
  imageRole: string
  brandTone: string
  outputTarget: string
}

export type GeneratorResult = {
  layout: any | null
  prompt: string
}

type ContextValue = {
  input: GeneratorInput
  setInput: (patch: Partial<GeneratorInput>) => void
  result: GeneratorResult
  saveTemplate: (name?: string) => void
  templates: any[]
}

const defaultInput: GeneratorInput = {
  pageType: 'Brand Playbook',
  canvasSize: 'A4 Portrait',
  contentDensity: 'Low',
  imageQuantity: '1',
  imageRole: 'Hero',
  brandTone: 'Neutral',
  outputTarget: 'Design'
}

const GeneratorContext = createContext<ContextValue | undefined>(undefined)

export function GeneratorProvider({ children }: { children: React.ReactNode }){
  const [input, setInputState] = useState<GeneratorInput>(defaultInput)
  const [result, setResult] = useState<GeneratorResult>({ layout: null, prompt: '' })
  const [templates, setTemplates] = useState<any[]>([])

  useEffect(()=>{
    setTemplates(loadTemplates())
  },[])

  useEffect(()=>{
    const layout = generateLayout(input)
    const prompt = generatePrompt(input, layout)
    setResult({ layout, prompt })
  }, [input])

  const setInput = (patch: Partial<GeneratorInput>) => {
    setInputState(prev => ({ ...prev, ...patch }))
  }

  const saveTemplate = (name?: string) => {
    if(!result || !result.layout) return
    const t = {
      id: Date.now().toString(),
      name: name || `${input.pageType} — ${input.canvasSize}`,
      input,
      output: result
    }
    storageSaveTemplate(t)
    setTemplates(prev => [t, ...prev])
  }

  return (
    <GeneratorContext.Provider value={{ input, setInput, result, saveTemplate, templates }}>
      {children}
    </GeneratorContext.Provider>
  )
}

export function useGenerator(){
  const ctx = useContext(GeneratorContext)
  if(!ctx) throw new Error('useGenerator must be used within GeneratorProvider')
  return ctx
}
