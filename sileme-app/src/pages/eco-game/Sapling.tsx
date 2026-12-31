import '@/pages/eco-game/sapling.css'

function Leaf({x,y,angle,tone}:{x:number;y:number;angle:number;tone:string}){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    <path fill={tone} d="M0 0C-15-43 30-51 51-49 48-12 30 3 0 0Z"/>
    <path d="M1-2Q13-18 39-40M17-20V-34M25-27l12-2" fill="none" strokeWidth="2"/>
  </g>
}

export default function Sapling({step,watered,label}:{step:number;watered:boolean;label:string}){
  return <svg className={'sapling'+(watered?' growing':'')} viewBox="0 0 300 220" role="img" aria-label={label}
    stroke="#24352a" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" fill="none">
    <ellipse cx="150" cy="201" rx="94" ry="8" fill="#1d332521" stroke="none"/>
    <path d="M84 139q66-28 132 0l-8 10H87z" fill="#69482d"/>
    {step===0?<g className="kernel">
      <path d="M148 142q-42-12-15-52 38 14 15 52" fill="#ecbd68"/>
      <path d="m135 105 13 35"/>
    </g>:<g className="sprout">
      <path d={step===1?'M149 145q10-31-2-55':'M149 145q14-45-2-93'} strokeWidth={step===1?6:10}/>
      <Leaf x={150} y={106} angle={-80} tone="#64895b"/>
      <Leaf x={154} y={107} angle={18} tone="#a6b96c"/>
      {step>1&&<>
        <Leaf x={151} y={78} angle={-6} tone="#477766"/>
        <Leaf x={148} y={66} angle={-91} tone="#92a960"/>
        <path d="M135 99q-51 2-61 18" />
        <Leaf x={94} y={103} angle={-110} tone="#396d55"/>
      </>}
      {step>2&&<>
        <Leaf x={150} y={56} angle={-37} tone="#a9bd6a"/>
        <Leaf x={196} y={78} angle={30} tone="#688345"/>
        <circle cx="201" cy="89" r="14" fill="#d3542e"/>
        <circle cx="103" cy="70" r="12" fill="#e3933b"/>
      </>}
    </g>}
    <path d="M92 148h116l-15 48h-86z" fill="#bd5e38"/>
    <path d="M83 138h134v17H83z" fill="#dd9658"/>
    <path d="M111 160h79" stroke="#f8d392"/>
    <path d="M128 172v6m45-6v6" strokeWidth="5"/>
    <path d={step?'M142 178q8 10 16 0':'M142 179h16'}/>
    {watered&&<path className="ink-drop" fill="#29584b" d="M131 132q-19 0 0-32 19 32 0 32"/>}
  </svg>
}
