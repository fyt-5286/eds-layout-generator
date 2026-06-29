// Simple rule engine

export function generateLayout(input:any){
  const out:any = {}
  const pt = input.pageType || ''
  const cs = input.canvasSize || ''
  const density = (input.contentDensity || 'Medium').toLowerCase()
  const imgQty = Number(input.imageQuantity) || 0
  
  // defaults
  out.columns = 12
  out.margin = '24px'
  out.gutter = '16px'
  out.baseline = '4px'
  out.contentWidth = 'auto'
  out.typographyScale = '1.125'
  out.imageTextRatio = '50%'
  out.pattern = 'Modular'
  out.spacingRules = 'standard'
  out.principle = 'Editorial clarity'

  if(pt === 'Brand Playbook' && cs === 'A4 Portrait'){
    out.columns = 12
    out.margin = '22mm'
    out.gutter = '5mm'
    out.baseline = '4mm'
    out.contentWidth = '4–6 columns'
    out.typographyScale = '1.25'
    out.pattern = 'Statement / image-led'
    out.imageTextRatio = imgQty === 1 ? '65%–80%' : '50%'
    out.principle = 'Generous whitespace, typographic rhythm'
  }

  if(pt === 'Shopify Website' && cs === '1440 Desktop'){
    out.columns = 12
    out.maxWidth = '1280px'
    out.margin = '80px'
    out.gutter = '24px'
    out.sectionPadding = '120px'
    out.contentWidth = '4–5 columns'
    out.typographyScale = '1.125'
    out.pattern = 'Grid with content blocks'
    out.principle = 'Flexible web grid, readable measures'
  }

  if(pt === 'Presentation' && cs === '16:9'){
    out.columns = imgQty === 1 ? 6 : 12
    out.margin = '80–120px'
    out.gutter = '24–32px'
    out.contentWidth = 'depending on slide'
    out.pattern = 'Bold hero, modular sections'
  }

  if(cs === 'Mobile'){
    out.columns = 4
    out.margin = '20–24px'
    out.gutter = '12–16px'
    out.contentWidth = 'full-bleed / 4 columns'
    out.pattern = 'Single-column, stacked'
  }

  if(density === 'low'){
    out.spacingRules = 'more whitespace — image-led or statement layout'
  }
  if(density === 'high'){
    out.spacingRules = 'tighter spacing — stricter grid, cards or tables'
    out.principle = out.principle + ' — preserve body copy legibility'
  }

  if(imgQty === 1){
    out.pattern = 'Image-led; image ratio 65%–80%'
    out.imageTextRatio = '65%–80%'
  }

  return out
}
