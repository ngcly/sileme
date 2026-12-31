import { format,programs } from '@/mock/programs'
import { verdict } from '@/services/rooms'

const play=programs[0]
Page({
  data:{play,count:0,text:play.intro,ending:'',missing:false},
  onLoad(query){
    const n=Number(query?.result)
    if(Number.isInteger(n)&&play.options[n])this.end(n)
  },
  use(e){
    if(this.data.ending||this.next>Date.now())return
    const count=this.data.count+1
    this.next=Date.now()+format.cooldown
    this.setData({count,text:count===format.threshold?play.bonus:play.effects[e.currentTarget.dataset.index]})
  },
  vote(e){if(!this.data.ending)this.end(Number(e.currentTarget.dataset.index))},
  end(n){
    this.result=n
    this.setData({ending:verdict(play,{me:n}).join(' · ')})
  },
  onShareAppMessage(){
    return this.data.ending?{title:'虚构娱乐 · '+this.data.ending,path:'/stage/index?result='+this.result}:
      {title:'虚构娱乐 · '+play.title,path:'/stage/index'}
  },
  fallback(){this.setData({missing:true})}
})
