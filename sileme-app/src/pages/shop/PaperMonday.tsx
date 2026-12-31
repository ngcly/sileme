import '@/pages/shop/monday.css'

function Rosette(){
  return <g fill="#f9e7b6">
    {Array.from({length:8},(_,i)=><g key={i} transform={'rotate('+45*i+')'}>
      <path d="M-5-63Q-33-58-25-47Q-23-56-10-53Q-19-49-10-46L0-59 10-46Q19-49 10-53Q23-56 25-47Q33-58 5-63L0-59Z"/>
      <path d="M0-86L7-74 0-68 -7-74Z"/>
    </g>)}
    <circle r="43" stroke="#f9e7b6" strokeWidth="2" fill="none"/>
    <circle r="39"/>
  </g>
}
function Sheet({next=false}:{next?:boolean}){
  return <g transform="translate(146 128)">
    <path d="M-80-65L-61-82H61L80-65V65L61 82H-61L-80 65Z" fill="#af3521" stroke="#3f231b" strokeWidth="3"/>
    <path d="M-71-61L-57-74H57L71-61V61L57 74H-57L-71 61Z" stroke="#ffdfa2" fill="none" strokeWidth="2"/>
    <Rosette/>
    <text y="10" textAnchor="middle" fontSize="31" fontWeight="900" fill="#842416">{next?'周二':'周一'}</text>
  </g>
}
export function PaperMonday({cut}:{cut:boolean}){
  return <svg className={'paper-monday'+(cut?' snip':'')} viewBox="0 0 320 234" aria-hidden="true" fontFamily="var(--book)">
    <ellipse cx="147" cy="214" rx="115" ry="10" fill="#1c332b" opacity=".17"/>
    <g transform="rotate(-5 146 119)" strokeLinejoin="round">
      <rect x="59" y="33" width="174" height="181" rx="7" fill="#ddbb81" stroke="#30281b" strokeWidth="5"/>
      <path fill="#fff2c9" stroke="#31291e" strokeWidth="3" d="M59 36H233V207H59Z"/>
      <Sheet next/>
      <g className="monday-leaf"><Sheet/></g>
      <path fill="#25332b" d="M57 25H235V48H57Z"/>
      <path d="M91 36V16m110 20V16" stroke="#283127" strokeWidth="13" strokeLinecap="round"/>
      <path d="M91 36V16m110 20V16" stroke="#eed39e" strokeWidth="5" strokeLinecap="round"/>
      <text x="146" y="41" textAnchor="middle" fontSize="13" fill="#fff2c9" letterSpacing="2">虚构道具</text>
      <path d="M68 55H226" stroke="#fee6ab" strokeWidth="2" strokeDasharray="6 4"/>
      <g className="snips" stroke="#30261c" strokeWidth="3.5" fill="#dee2cf" strokeLinecap="round">
        {[-1,1].map(k=><g key={k} transform={'translate(240 55) scale(1 '+k+')'}>
          <g className="blade">
            <path d="M-49-14L5-2 18 8 9 10-2 4Q-38-3-49-14Z"/>
            <ellipse cx="23" cy="13" rx="13" ry="9" fill="#812c1d"/>
            <ellipse cx="23" cy="13" rx="7" ry="4" stroke="none" fill="#f6de9e"/>
          </g>
        </g>)}
        <circle cx="240" cy="55" r="4.5" fill="#f4c967"/>
      </g>
    </g>
    {cut&&<g transform="rotate(9 223 179)">{Array.from('周六补班',(c,i)=>
      <g key={c} transform={'translate('+(174+31*i)+' 178)'}>
        <g className="confetti" style={{animationDelay:650+i*80+'ms'}}>
          <path d="M-17-18L13-20 16 18 -14 19Z" fill="#fbe2a0" stroke="#8b241c" strokeWidth="2.5"/>
          <text textAnchor="middle" y="8" fill="#872519" fontSize="24" fontWeight="900">{c}</text>
        </g>
      </g>)}</g>}
  </svg>
}
