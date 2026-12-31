import type { CareAction, Family } from '@/lib/care'
import { isGift, makeEvent, type HallAction } from '@/lib/hall'
import { initialMemorials } from '@/mock/memorials'
import { requireOk as check, short, uid } from '@/lan/model'

export const subject=(id:string)=>initialMemorials.find(m=>m.id===id)
export const participant=(f:Family,me:string)=>f.members.find(x=>x.id===me)
export function create(families:Family[],me:string,memorial:string,name:string){
  const m=subject(memorial)
  check(m && !families.some(f=>f.owner===me && f.memorial===memorial),'已建馆或对象无效')
  const id=uid()
  families.push({id,memorial,owner:me,about:'',version:1,
    members:[{id:me,name:short(name,24),level:'owner'}],tasks:[],stories:[],events:[]})
  return id
}
function ritual(a:HallAction,owner:boolean,reader:boolean):HallAction{
  if(a.kind==='letter'){
    check(a.visibility==='private'||(!reader && a.visibility==='family'))
    return {kind:'letter',visibility:a.visibility,message:short(a.message,1000)}
  }
  check(!reader)
  if(a.kind==='flowers'){
    check(['yellow','lily','chrysanthemum'].includes(a.flower))
    return {kind:'flowers',flower:a.flower,message:a.message?short(a.message,160):''}
  }
  check(typeof a.kind==='string' && (isGift(a.kind)||['silence','kneel','kowtow','triple'].includes(a.kind)||a.kind==='clear' && owner))
  return {kind:a.kind}
}
export function contribute(f:Family,me:string,a:CareAction,now:number){
  const m=participant(f,me)
  check(m)
  if(a.type==='event'){
    const action=ritual(a.action,me===f.owner,m.level==='reader')
    const event=makeEvent(f.memorial,me,m.name,action,now,uid())
    f.events.unshift(event)
    return event.id
  }
  check(m.level!=='reader')
  switch(a.type){
    case 'about':
      check(f.version===a.version && me===f.owner,'资料有变动，请重新核对')
      f.about=short(a.text,240)
      f.version++
      break
    case 'story': {
      const image=a.image
      check(image===undefined || typeof image==='string' && image.length<=110000 && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(image),'照片过大或格式无效')
      check(f.stories.length<30,'每馆最多收录 30 件旧物')
      f.stories.unshift({id:uid(),title:short(a.title,30),image,by:me,at:now,parts:[{by:me,name:m.name,at:now,text:short(a.text,600)}]})
      break
    }
    case 'append': {
      const story=f.stories.find(x=>x.id===a.story)
      check(story && story.parts.length<100)
      story.parts.push({by:me,name:m.name,at:now,text:short(a.text,600)})
      break
    }
    case 'task':
      check(f.tasks.length<100)
      f.tasks.unshift({id:uid(),text:short(a.text,80),done:false})
      break
    case 'toggle':case 'release':case 'claim': {
      const t=f.tasks.find(x=>x.id===a.task)
      check(t)
      if(a.type==='claim'){
        check(!t.assignee,'已经有人认领')
        t.assignee=me
      }else{
        check(t.assignee===me || f.owner===me && !!t.assignee)
        if(a.type==='release'){delete t.assignee;t.done=false}
        else t.done=!t.done
      }
      break
    }
    default:check(false)
  }
  return ''
}
