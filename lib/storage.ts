// Local storage helpers for templates

const KEY = 'eds_templates_v1'

export function loadTemplates(){
  if(typeof window === 'undefined') return []
  try{
    const raw = window.localStorage.getItem(KEY)
    if(!raw) return []
    return JSON.parse(raw)
  }catch(e){
    console.error(e)
    return []
  }
}

export function saveTemplate(t:any){
  if(typeof window === 'undefined') return
  const cur = loadTemplates()
  cur.unshift(t)
  window.localStorage.setItem(KEY, JSON.stringify(cur))
}

export function clearTemplates(){
  if(typeof window === 'undefined') return
  window.localStorage.removeItem(KEY)
}
