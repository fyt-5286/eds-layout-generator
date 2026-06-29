import layoutRules from '../../data/layoutRules.json'
import typographyRules from '../../data/typographyRules.json'
import spacingRules from '../../data/spacingRules.json'
import imageRules from '../../data/imageRules.json'

import RuleCard from '../../components/RuleCard'

export default function RulesPage(){
  const ruleGroups = [
    {title:'Layout Rules', data: layoutRules},
    {title:'Typography Rules', data: typographyRules},
    {title:'Spacing Rules', data: spacingRules},
    {title:'Image Rules', data: imageRules}
  ]

  return (
    <section>
      <h2 className="text-2xl font-thin mb-6">Rule Library</h2>
      <div className="space-y-8">
        {ruleGroups.map(g=> (
          <div key={g.title}>
            <h3 className="text-lg font-medium mb-3">{g.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {g.data.map((r:any, i:number)=> <RuleCard key={i} rule={r} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
