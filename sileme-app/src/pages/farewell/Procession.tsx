import { useLayoutEffect, useRef } from 'react'

// M16 · 两排共用步程，落地的脚抵消前进距离。见 2026-12-31-m16-acceptance.md。
const positions=[29,68,246,285]
function Row({far=false}:{far?:boolean}){
  return <g transform={far?'translate(15 -19)':undefined}>
    {positions.map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      <g data-porter="" fill="none" stroke="#191915">
        <path stroke="#261f16" strokeWidth="8" d="M-5 178l-3 33h-6"/>
        <path stroke="#261f16" strokeWidth="8" d="M5 178l3 33h-6"/>
        <g>
          <path d="M-12 133h23l7 51h-35Z" fill={far?'#807d69':i%2?'#e4dfbf':'#41564d'}/>
          <circle cx="-4" cy="121" r="15" fill={far?'#c7b38f':'#fae3b9'}/>
          <path fill={far||i%2?'#e4dfbf':'#202821'} d="M-23 116l20-23 18 23Z"/>
          <path d="M-13 122h.4m9 0h.4m-10 7h5"/>
          <path stroke="#cb9d52" d="M-10 171h20"/>
        </g>
      </g>
    </g>)}
    <path data-pole="" d="M6 143Q156 153 307 143" strokeWidth="9" fill="none"/>
    {positions.map(x=><g key={x} transform={'translate('+x+' 0)'}>
      <g data-grip="">
        <path d="M8 154l-6 7-12-12" strokeWidth="10" fill="none"/>
        <circle cx="-10" cy="146" r="5" fill="#f6d59c"/>
      </g>
    </g>)}
  </g>
}

function Cabin(){
  return <g data-cabin="">
    <path d="M91 66h136v115H91z" fill="#903924"/>
    <path fill="#212a25" d="M114 74h92v94h-92z"/>
    <path fill="#bc4830" d="M88 66h71l-48 63 25 40H88zm144 0h-71l48 63-25 40h48z"/>
    <path fill="#d4ad67" d="M59 74l49-24 52-27 48 25 52 26z"/>
    <path fill="#bd4932" d="M55 61q81-9 105-45 30 35 105 45l-10 4H66z"/>
    <circle cx="160" cy="16" r="10" fill="#f6d276"/>
    <path stroke="#e8c377" d="M98 129h16m92 0h16M97 174h125"/>
    <path stroke="#f6ce81" strokeWidth="3" d="M121 53l29-21m46 21-24-21M69 75v14m182-14v14"/>
    <path fill="#f6ce81" d="M65 89h8l3 14H62zm182 0h8l3 14h-14z"/>
  </g>
}

export function Procession({move,overload=false}:{move:boolean;overload?:boolean}){
  const group=useRef<SVGGElement>(null)
  useLayoutEffect(()=>{
    const train=group.current!
    if(!move||document.hidden)return
    const shadow=train.querySelector('ellipse')!
    const cabin=train.querySelector('[data-cabin]')!
    const poles=train.querySelectorAll('[data-pole]')
    const grips=train.querySelectorAll('[data-grip]')
    const porters=train.querySelectorAll('[data-porter]')
    const up=(el:Element,y:number)=>el.setAttribute('transform','translate(0 '+y+')')
    let frame=0
    const start=performance.now()
    function draw(ms:number){
      const elapsed=Math.max(ms-start,0)
      const step=Math.min(6,elapsed/305)
      const weight=Math.min(1,6-step)
      const wave=step*Math.PI*2
      // Only the overloaded ride springs up. The empty sedan arrives with no jump.
      const flight=overload?Math.min(1,Math.max(0,(elapsed-1880)/530)):0
      const jump=4*flight*(1-flight)
      const crouch=overload?Math.max(0,1-Math.abs(elapsed-1800)/80,1-Math.abs(elapsed-2480)/70):0
      const rise=Math.sin(wave)*3.2*weight+6*crouch
      const sag=5+weight*(3.5+3.5*Math.sin(wave-.9))+6*crouch-3*jump
      train.setAttribute('transform','translate('+((6-step)*29)+' '+(-27*jump)+')')
      shadow.setAttribute('cy',String(215+27*jump))
      shadow.setAttribute('rx',String(149-28*jump))
      up(cabin,rise+sag-5)
      poles.forEach(p=>p.setAttribute('d',`M6 ${143+rise}q150 ${sag*2} 301 0`))
      porters.forEach((man,i)=>{
        const x=(positions[i%4]-6)/301
        const shoulder=rise+4*x*(1-x)*(sag-5)
        up(man.children[2],shoulder)
        up(grips[i],shoulder)
        for(let foot=0;foot<2;foot++){
          const t=(step+foot+Math.floor(i/4))%2
          const lift=t>1?Math.sin(Math.PI*(t-1))*11*weight:jump*(foot?8:3)
          const stride=(t<1?t:2-t)-.5
          const hip=foot?5:-5
          const toe=hip+stride*29*weight
          const knee=(hip+toe)/2-lift*.8-crouch*8
          man.children[foot].setAttribute('d',`M${hip} ${178+shoulder} L${knee} ${195-lift*.45} L${toe} ${211-lift}h-7`)
        }
      })
      if(elapsed<(overload?2550:1830))frame=requestAnimationFrame(draw)
    }
    function settle(){
      cancelAnimationFrame(frame)
      draw(start+2600)
    }
    const hide=()=>{if(document.hidden)settle()}
    document.addEventListener('visibilitychange',hide)
    draw(start)
    return ()=>{document.removeEventListener('visibilitychange',hide);settle()}
  },[move,overload])
  return <svg className="fare-procession" viewBox="0 0 332 230" stroke="#19201d" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
    <g ref={group}>
      <ellipse cx="164" cy="215" rx="149" ry="10" fill="#0b110e" opacity=".48" stroke="none"/>
      <Row far/><Cabin/><Row/>
    </g>
  </svg>
}
