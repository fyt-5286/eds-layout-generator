export default function RuleCard({ rule }: { rule: any }){
  return (
    <div className="p-4 border bg-white">
      <h4 className="text-sm font-medium mb-2">{rule.title}</h4>
      <p className="text-xs text-eGray-700 mb-2">{rule.description}</p>
      {rule.details && <pre className="text-xs">{JSON.stringify(rule.details, null, 2)}</pre>}
    </div>
  )
}
