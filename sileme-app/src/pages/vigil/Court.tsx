import { format } from '@/mock/programs'
import '@/pages/vigil/court.css'

function Official({knocks,ending}:{knocks:number;ending:number}){
  const happy=ending===0
  const worried=ending===1||ending===2
  return <g transform="translate(344 162)" stroke="#39251d" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
    <g className="official">
      <path fill="#a2341d" d="M-111 118Q-113 47-58 38L53 34Q120 45 119 118Z"/>
      <path fill="#eed18b" d="M-67 41L-10 105 52 41 29 29-7 65-46 31Z"/>
      <path fill="#ffe0ab" d="M-77-4Q-101-27-103 1T-76 33Q-40 76 36 53L74 28Q101 19 92-5 79-20 71-8 63-83-3-83T-77-4"/>
      <path fill="#e3935a" stroke="none" d="M-70-17Q-55 52 25 54-84 72-70-17"/>
      <path fill="#3c2930" d="M-76-2Q-92-82-12-86 59-98 73-12L62-3 51-40Q-1-57-57-27L-66 2Z"/>
      <g fill="#c34b32" stroke="none"><ellipse cx="-48" cy="16" rx="16" ry="8"/><ellipse cx="43" cy="16" rx="16" ry="8"/></g>
      <path d={worried?'M-50-4l26-17m37 1 33 17':'M-53-23l30 10m38 0 31-12'} fill="none" strokeWidth="8"/>
      {happy?<path d="M-43 3q10-14 21-2M15 1q8-14 19-2" fill="none"/>:<g strokeWidth="4" fill="#fff9e7">
        <ellipse cx="-32" cy="1" rx="14" ry={worried?16:8}/><ellipse cx="25" cy="1" rx="14" ry={worried?16:8}/>
        <path d="M-29 0v3m60-4v3" strokeWidth="8"/></g>}
      <path d="M-3 0l-8 13 14 1" fill="none" strokeWidth="4"/>
      <path fill="#35222a" d="M-4 24C-24 8-26 37-52 21Q-38 44-4 29 29 45 49 18C25 34 22 9-4 24Z"/>
      <path d={happy?'M-18 37Q-6 53 10 37Z':'M-18 41Q-7 32 9 41'} fill={happy?'#b84732':'none'} strokeWidth="4"/>
      <path d="M-24 51Q-1 62 23 50Q20 89-4 106Q-18 86-24 51" fill="#372b32"/>
      <path d="M0 58q6 10-3 29" stroke="#b58b60" strokeWidth="3" fill="none"/>
      {(knocks>0||worried)&&<path className="sweat" d="M71-25q-19 18-14 27t19 2q7-3-5-29" fill="#8bdded" strokeWidth="4"/>}
      <g key={knocks} className={knocks?'hat shaken':'hat'} fill="#222938">
        <path d="M-68-56Q-166-113-171-74Q-172-44-61-44M61-55Q176-104 163-61Q157-41 60-43"/>
        <path d="M-83-35Q-90-67-65-75Q-64-138-8-131Q60-137 62-74Q83-67 77-35Z"/>
        <path d="M-63-77q57-20 123 0M-81-46h156" stroke="#e6ae54" fill="none"/>
        <path d="M-45-90Q-41-116-17-116" stroke="#666275" fill="none"/>
        <path d="M-26-55l22-23 22 23-22 22Z" fill="#fad07a"/><circle cx="-4" cy="-55" r="9" strokeWidth="3" fill="#cc4b37"/>
      </g>
      {[-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
        <path fill="#b8412a" d="M78 62Q134 48 124 122H65Z"/>
        <path fill="#ffe5af" d="M43 100q-8-27 14-18 12-23 26-5 26 1 18 25Z"/>
      </g>)}
    </g>
  </g>
}
function Marks({steps,eggs}:{steps:number;eggs:number}){
  return <>
    {Array.from({length:Math.min(steps,5)},(_,i)=><g key={'foot'+i+(i===4?steps:0)} transform={'translate('+(615-(i*59)%127)+' '+(265-(i*37)%94)+') rotate('+(i%2?32:-27)+')'}>
      <g className="boot" fill="#482a1b" opacity=".84">
        <path d="M-20-10Q-29-46-2-49 28-49 18-14L13 8H-15ZM-15 15H14Q19 46-2 44-19 45-15 15"/>
        <path d="M-13-34l14 10 15-10m-29 20L0-4l13-10m-23 39H9" fill="none" stroke="#d9ad70" strokeWidth="4"/>
      </g>
    </g>)}
    {Array.from({length:Math.min(eggs,6)},(_,i)=><g key={'egg'+i+(i===5?eggs:0)} transform={'translate('+(593-(i*79)%147)+' '+(203+(i*47)%92)+') rotate('+(i*21-25)+')'}>
      <g className="egg-splash" strokeWidth="3">
        <path fill="#fff8da" stroke="#bb8840" d="M-21-28Q-7-51 14-27C49-30 62 2 32 7Q27 46 2 33C-10 49-23 65-26 20Q-66-4-21-28"/>
        <circle r="23" fill="#ffae12" stroke="#dc7518"/><path d="M-16-4q1-8 10-10" stroke="#fff2a2" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="46" cy="-26" r="6" fill="#fffbe2"/>
      </g>
    </g>)}
  </>
}
function Files({n}:{n:number}){
  return <g aria-hidden="true">{Array.from({length:Math.min(n,10)},(_,i)=><g key={i} transform={'translate('+(i%3*7)+' '+(-i*14)+')'}>
    <g className="case-slip"><rect width="175" height="30" rx="6" fill={i%2?'#f3c98e':'#fff0ca'} stroke="#62311d" strokeWidth="4"/>
      <path d="M30 1v28m100-28v28" stroke="#ac3729" strokeWidth="12"/>
    </g></g>)}</g>
}

function Afterpiece({title,ending,age,counts}:{title:string;ending:number;age:number;counts:number[]}){
  const tied=title.startsWith('平票')
  const id=['free','again','reject'][ending]??(tied?'tie':'empty')
  const label=['本人交接本人','新状纸堵门','孟婆 · 轮回窗口'][ending]??(tied?'两边都不肯签字':'一本空卷宗')
  const seal=['返聘书','加审','退件'][ending]??(tied?'再审':'休庭')
  const sub=['交接完毕 · 继续当值','先给椅子放一天假','缺下辈子的在职证明'][ending]??(tied?'择日再审':'无人投票')
  return <svg viewBox="0 0 720 390" width="720" height="390" className={'court ruling '+id+(age<3?' reveal':'')} data-ending={id} role="img" aria-label={title+'，'+label+'，'+sub}>
    <rect width="720" height="390" fill={ending===2?'#293d41':ending===0?'#ffdda0':'#854126'}/>
    {ending===0?<g>
      <circle cx="361" cy="151" r="118" fill="#ee913d"/>
      <path d="M0 201L92 102 229 215 370 161 455 210 632 88 720 123V390H0" fill="#92794b"/>
      {[0,1].map(i=><g key={i} transform={'translate('+(i?496:217)+' 201) scale('+(i?-.77:.77)+' .77) translate(-344 -162)'}>
        <Official knocks={0} ending={i?1:0}/>
      </g>)}
      <g fill="#82331d" stroke="#48241a" strokeWidth="6">
        <path className="exit-left" d="M-287 0H40V390H-287Z"/><path className="exit-right" d="M680 0h327v390H680Z"/>
      </g>
      <path d="M0 0H720V52H0Z" fill="#3b2520"/>
      <text x="360" y="40" fontSize="34" fill="#ffdc96">交 班 门</text>
      <g fill="#551d14" fontSize="34"><text x="125" y="96">下班</text><text x="595" y="96">接班</text></g>
    </g>:ending===1?<g>
      <path d="M386 32h291v265H386Z" fill="#f7c068" stroke="#522117" strokeWidth="18"/>
      <path d="M522 39v251" stroke="#b56234" strokeWidth="10"/>
      <g transform="translate(-113 21)"><Official knocks={counts[0]} ending={1}/></g>
      <g transform="translate(400 235) scale(1.35)"><Files n={10}/></g>
      <g transform="translate(302 255) rotate(-13)"><Files n={6}/></g>
      <g transform="translate(485 68) rotate(8)"><rect x="-83" y="-26" width="166" height="56" fill="#ffe1a4" stroke="#64301e" strokeWidth="4"/><text fontSize="36" y="13">又来一摞</text></g>
    </g>:ending===2?<g>
      <circle cx="527" cy="158" r="136" fill="#48645c" stroke="#d8aa60" strokeWidth="8" strokeDasharray="6 10"/>
      <image href="/prints/granny.webp" x="336" y="44" width="374" height="264"/>
      <g className="next-window">
        <rect x="32" y="73" width="320" height="207" fill="#f9e9bf" stroke="#b48144" strokeWidth="7"/>
        <text x="192" y="125" fontSize="36">调休申请</text>
        <path d="M60 146H323M60 196H323" stroke="#ae8e5a" strokeWidth="3"/>
        <text x="192" y="182" fontSize="27">申请人 · 秦桧</text><text x="192" y="240" fontSize="32" fill="#ad3024">证明未附</text>
      </g>
      <text x="361" y="45" fontSize="35" fill="#ffdda2">轮 回 窗 口</text>
    </g>:<g>
      <path d="M123 72H603L627 231 361 251 96 224Z" fill="#ffe2aa" stroke="#48221b" strokeWidth="7"/>
      <path d="M361 71v176" stroke="#b69156" strokeWidth="5"/>
      <text fontSize="74" x="229" y="182">{tied?'准':'空'}</text><text fontSize="74" x="489" y="182">{tied?'驳':'卷'}</text>
    </g>}
    <path d="M0 287H720V390H0Z" fill="#301e17"/>
    <text x="267" y="351" fontSize="41" fill="#fff0c5">{sub}</text>
    <g transform="translate(600 325) rotate(-7)">
      <g className="office-stamp">
        <rect x="-94" y="-46" width="188" height="92" rx="4" fill="#fff1c9" stroke="#ba3724" strokeWidth="9"/>
        <text x="0" y="17" fontSize="47" fill="#a82e1d">{seal}</text>
      </g>
    </g>
  </svg>
}

export function Court({counts,title,ending,age=0}:{counts:number[];title?:string;ending:number;age?:number}){
  const [knocks,steps,eggs,papers]=counts
  const secret=counts.reduce((sum,n)=>sum+n,0)>=format.threshold
  if(title)return <Afterpiece title={title} ending={ending} counts={counts} age={age}/>
  const description=[knocks?'惊堂木弹起，考勤簿落下':'秦桧候审',steps+' 个鞋印',eggs+' 枚鸡蛋',papers+' 份状纸',secret?'隐藏考勤记录公布':''].filter(Boolean).join('，')
  return <svg viewBox="0 0 720 390" width="720" height="390" className="court hearing" role="img" aria-label={description} data-ending="hearing">
    <Official knocks={knocks} ending={ending}/>
    <path d="M0 274H720v116H0Z" fill="#722d1b" stroke="#3c2115" strokeWidth="6"/>
    <path d="M0 277H720v46H0Z" fill="#bc5128"/><path d="M0 324H720M0 336H720" stroke="#edb25d" strokeWidth="5"/>
    <g transform="rotate(6 571 182)"><path d="M470 91h203v222H470z" fill="#ffdfa1" stroke="#72421d" strokeWidth="5"/>
      <path d="M456 91h232m-232 224h232" stroke="#6c321c" strokeWidth="19" strokeLinecap="round"/>
      <path d="M456 90h232m-232 224h232" stroke="#d59745" strokeWidth="8" strokeLinecap="round"/>
      <text x="573" y="148" fontSize="35">下班申请</text>
      <path d="M488 163H652M496 225H630m-134 26h143" stroke="#995637" strokeWidth="4"/>
      <text x="573" y="203" fontSize="27">工作太累</text>
      <rect x="597" y="253" width="44" height="44" stroke="#bc3728" fill="none" strokeWidth="4"/><text x="619" y="286" fontSize="31" fill="#b72b18">待</text>
      <Marks steps={steps} eggs={eggs}/></g>
    {(!!knocks||secret)&&<g key={knocks+'-'+secret} className="bookfall">
      <g transform="translate(125 213) rotate(-9)"><rect x="-86" y="-85" width="172" height="165" rx="6" fill="#244c53" stroke="#351e16" strokeWidth="7"/>
        <path d="M-65-85v166M-83-65h26m-26 46h26m-26 45h26m-26 43h26" stroke="#efc57d" fill="none" strokeWidth="4"/>
        <rect x="-53" y="-67" width="125" height="56" fill="#fff0bf"/><text x="9" y="-28" fontSize="32">考勤簿</text>
        <text x="8" y="42" fontSize="34" fill="#ffe597">{secret?'三分钟':'待查'}</text>
      </g>
    </g>}
    <g transform="translate(49 301)">
      <g key={'block'+knocks} className={knocks?'court-block':''}>
        <path d="M0 11l28-15h115l13 14-19 37H6Z" fill="#291d16" stroke="#f5c56e" strokeWidth="4"/>
        <path d="M4 12H149" stroke="#926440" strokeWidth="4"/>
        <text x="73" y="41" fontSize="27" fill="#ffdc8b">惊堂木</text>
      </g>
    </g>
    {papers>0&&<g transform="translate(224 304)"><Files n={papers}/></g>}
    {papers>0&&<g key={papers} className="petition">
      <path d="M206 254l113-41 35 88-111 36z" fill="#fff0c5" stroke="#743827" strokeWidth="4"/>
      <path d="M153 287h238l-22 68H178Z" fill="#602419" stroke="#edb04c" strokeWidth="6"/>
      <text x="271" y="333" fontSize="33" fill="#ffe798">状纸 · {papers}</text>
    </g>}
    {knocks>0&&<path className="lash" key={'lash-'+knocks} d="M-25 310Q251-30 310 73Q344 130 200 223" fill="none" stroke="#ffde7f" strokeWidth="12"/>}
  </svg>
}
