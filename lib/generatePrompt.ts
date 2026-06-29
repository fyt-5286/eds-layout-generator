export function generatePrompt(input:any, layout:any){
  const lines:string[] = []
  lines.push(`Create an editorial layout for ${input.pageType} on ${input.canvasSize}.`)
  lines.push(`Brand tone: ${input.brandTone}. Content density: ${input.contentDensity}.`)
  lines.push(`Recommended grid: ${layout.columns} columns; margin ${layout.margin}; gutter ${layout.gutter}.`)
  lines.push(`Typography scale suggestion: ${layout.typographyScale}.`) 
  lines.push(`Layout principle: ${layout.principle}.`) 
  if(input.imageQuantity === '1') lines.push('Make the design image-led with a hero image ratio of 65%–80%.')

  if(input.outputTarget === 'Codex'){
    lines.push('\n---\nDeveloper instructions:')
    lines.push(`Implement this layout using Next.js (App Router) and Tailwind CSS. Use a responsive 12-column Tailwind grid, configure container max-width to ${layout.maxWidth || 'fluid'}, set gutters and margins with utility classes or CSS variables, and create reusable components for Grid, Column, and Content blocks. Ensure typography scale is handled with utility classes or a Tailwind plugin. Include accessible image markup and a CMS-agnostic data shape. Provide sample JSX for the main layout and note where to plug in dynamic content.`)
  }

  return lines.join('\n')
}
