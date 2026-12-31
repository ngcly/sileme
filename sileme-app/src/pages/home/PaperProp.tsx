import '@/pages/home/paper-props.css'

type Prop = 'clock' | 'report' | 'sock'
type Effect = 'call' | 'ding' | 'ash' | 'annual' | 'date' | 'found'

function Clock({effect}:{effect?:Effect}){
  return <>
    <ellipse cx="122" cy="185" rx="88" ry="5" stroke="none" fill="#29321a26"/>
<g className="ticker">
    <path d="m76 148-11 31 8 3 18-24m72-10 13 31-9 3-19-24" fill="#2c4035"/>
    <path d="M81 48c-4-48 82-46 79 1" fill="none" strokeWidth="5"/>
<path d="m79 65-17-28m97 28 18-29M120 45V29m-8 0h16" strokeWidth="5"/>
<g id="recycle-bell">
    <path d="m59 30-3-6 8-5 4 6" fill="#d6ab61"/>
    <path d="M41 65C24 35 65 4 89 33L42 66Z"/>
    <path d="M44 54q-3-12 10-19" stroke="#f6d9b2" strokeWidth="3" fill="none"/>
    <path d="M40 65 88 32" strokeWidth="6"/>
    </g>
    <use href="#recycle-bell" transform="translate(240) scale(-1 1)"/>
<circle cx="120" cy="107" r="68" fill="#245447"/>
    <circle cx="120" cy="103" r="65" fill="#437866"/>
    <circle cx="120" cy="103" r="56" fill="#d7b776"/>
    <circle cx="120" cy="103" r="51" fill="#fff0ce" strokeWidth="1.8"/>
{Array.from({length:12},(_,i)=>
    <path key={i} transform={'rotate('+i*30+' 120 103)'} d={i%3?'M120 56v4':'M120 56v7'} strokeWidth={i%3?2:4}/>)}
    <path className="hands" d="M120 103 94 84m26 19 12-27" fill="none" strokeWidth="5"/>
    <path d="M112 95l38 39" stroke="#ac341c" strokeWidth="2.5"/>
    <circle cx="120" cy="103" r="5" strokeWidth="2"/>
{effect==='ding'?<path d="M98 116v8m41-8v8"/>:<path d="M92 120q6 6 12 0m29 0q6 6 12 0" fill="none"/>}
    <path d="m116 131q4-3 9 0" fill="none" strokeWidth="2.4"/>
    <g className="calls" fill="none">
    <path d="M24 57 13 55M32 37 20 28M210 43l13-8m-7 25 15-3"/>
    </g>
    </g>
{effect==='call'&&<g className="receiver" transform="translate(169 92) rotate(9)" fill="#252a23">
    <path d="M2 0q17-7 29 8 17 23 8 58l-6 8-17-6q-4-13 5-19l7-1Q26 22 14 20l-7 4Q-7 13 2 0Z"/>
    <path d="M6 2q17-2 21 6M19 56l15 5" strokeWidth="2" stroke="#adb19b"/>
    </g>}
  </>
}

function Report({effect}:{effect?:Effect}){
  return <>
    <ellipse cx="119" cy="183" rx="83" ry="7" fill="#23302224" stroke="none"/>
    <g className="memo">
      <g transform="rotate(-6 116 110)">
        <path d="M51 37h115v138H51z" fill="#4b7c64"/>
        <path d="M62 28h119v141H62z" fill="#e4bb79"/>
        <path d="M72 20h92l24 23v119H72z" fill="#fff1ce"/>
        <path d="M164 20v24h23" fill="#e7b55d"/>
        <path d="M95 42V21a8 8 0 0 1 16 0v28a13 13 0 0 1-26 0V30" fill="none"/>
        <path d="M92 76h71M92 87h42M94 145h73" stroke="#5a6047" strokeWidth="3"/>
        <path fill="#4b7c64" d="M100 141v-18h12v18zm22 0v-31h12v31z"/>
        <path d="M145 141V99h12v42z"/>
        <text x="137" y="63" textAnchor="middle" fontSize="21" fontWeight="800" fill="#2b3c33" stroke="none">{effect==='annual'?'年终总结':'周报'}</text>
      </g>
    </g>
    {effect==='ash'&&<>
      <path className="blaze" fill="#dd732e" d="M69 157q-23-25-3-55l18 20q-12-48 24-65-1 26 22 42l5-20q18 9 20 44l14-19q18 29-4 53z"/>
      {[0,1,2].map(i=><g key={i} transform={'translate('+(57+i*61)+' 147)'}>
        <g className="soot">
          <path d="M-7 8l-4 22m19-22 5 22M-12 0l-16-16M11 0l14-9" fill="none"/>
          <path d="M-19 0q-1-21 18-24Q18-26 20-1t-39 1" fill="#474737"/>
          <path stroke="#fff1ce" d="M-6-9v6M6-9v6" />
          <text y="-34" stroke="none" fill="#97311e" fontSize="20" fontWeight="bold" textAnchor="middle">{['一','二','三'][i]}</text>
        </g>
      </g>)}
    </>}
  </>
}

function Stocking({right=false}:{right?:boolean}){
  return <g transform={right?'translate(242 4) scale(-1 1)':undefined}>
    <g className={right?'mate':'left-sock'}>
      <path d="M67 38h62v107c0 34-59 37-86 29-28-8-24-47 6-49l18-3z" fill={right?'#b94027':'#427666'}/>
      <path d="M60 21h76v32H60zM66 69h62v13H66zM28 139q22-5 23 36-32-3-23-36zm101-15q-31-1-29 47 32-5 29-47z" fill="#f2d899"/>
      <path d="M71 31v12m13-12v12m13-12v12m13-12v12m13-12v12" stroke="#8e6144" strokeWidth="3"/>
      <path stroke="#fff0cd" d="M83 100v6m26-6v6m-18 6q6 7 12 0" fill="none"/>
    </g>
  </g>
}

function Socks({effect}:{effect?:Effect}){
  return <>
    <ellipse cx="115" cy="184" rx="90" ry="5" stroke="none" fill="#19281a22"/>
    <g transform={effect?'translate(0 8) scale(.92)':'translate(42 0) rotate(9 95 95)'}><Stocking/></g>
    {effect?<g transform="translate(15 8) scale(.92)"><Stocking right/></g>:
      <path fill="none" strokeDasharray="8 7" stroke="#817965" strokeWidth="2.5" d="M158 44h39v75l14 9q22 12 0 29-52 12-53-20z"/>}
    {effect==='date'&&<path className="heart" d="M120 84q-28-17-16-30 8-6 16 3 10-11 18-2t-18 29Z"/>}
    {effect==='found'&&<path fill="none" d="m104 15 6 11m16-16-3 14m24-11-10 13"/>}
  </>
}

export function PaperProp({art,effect}:{art:Prop;effect?:Effect}){
  return <svg aria-hidden="true" viewBox="0 0 240 202" className={'paper-prop '+(effect??'')}
    fill="#bc3921" stroke="#24271e" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
    {art==='clock'?<Clock effect={effect}/>:art==='report'?<Report effect={effect}/>:<Socks effect={effect}/>}
  </svg>
}
