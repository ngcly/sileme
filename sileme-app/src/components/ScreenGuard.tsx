import { Component, useEffect, type ReactNode } from 'react'

// Keep the current route and its fragment available when a lazy chunk misses the network.
export class ScreenGuard extends Component<{children:ReactNode;back:()=>void}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    if(!this.state.failed)return this.props.children
    return <main className="world"><h1>页面没有打开</h1>
      <p role="alert">连接可能中断，或本机加载的版本已变更。请检查网络再重试，提交结果请回原页面核对。</p>
      <button className="solid" onClick={()=>location.reload()}>重新加载</button>
      <button className="light" onClick={this.props.back}>返回上页</button></main>
  }
}

export function useViewport(){
  useEffect(()=>{
    const root=document.documentElement
    const viewport=window.visualViewport
    let frame=0
    const update=()=>{
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(()=>{
        const field=document.activeElement
        const editing=field?.matches('textarea,input:not([type=radio],[type=checkbox]),[contenteditable=true]')
        const compact=matchMedia('(pointer:coarse)').matches||innerWidth<700
        root.toggleAttribute('data-keyboard',!!editing&&compact)
        if(!editing||!compact||!field||viewport&&viewport.scale>1.05)return
        const r=field.getBoundingClientRect(),top=viewport?.offsetTop??0
        if(r.top<top+8||r.bottom>top+(viewport?.height??innerHeight)-12)field.scrollIntoView({block:'center'})
      })
    }
    const visibility=()=>root.toggleAttribute('data-hidden',document.hidden)
    visibility()
    document.addEventListener('visibilitychange',visibility)
    document.addEventListener('focusin',update)
    document.addEventListener('focusout',update)
    viewport?.addEventListener('resize',update)
    return ()=>{
      cancelAnimationFrame(frame)
      viewport?.removeEventListener('resize',update)
      document.removeEventListener('visibilitychange',visibility)
      document.removeEventListener('focusin',update)
      document.removeEventListener('focusout',update)
    }
  },[])
}
