import { dateKey } from '@/services/local'
import { thread } from '@/services/dispatches'
import type { ShowId } from '@/lib/comedy'

export function clueFor(id:ShowId,today=dateKey()){
  const story=thread(today)
  return story.finale===id?story:undefined
}
export function Clue({id,settled}:{id:ShowId;settled:boolean}){
  const story=clueFor(id)
  if(!story?.clue&&!story?.flavor)return null
  return <p className="receipt">仅你可见 · {settled?story.aside:story.clue&&'证物「'+story.clue+'」已带到现场。'}
    {story.flavor&&(' 孟婆送来「'+story.flavor+'」'+(settled?'，醒来仍须签收判词。':'试饮装。'))}</p>
}
