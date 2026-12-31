import { useNavigation } from '@/contexts'
import { useState } from 'react'
import { CopyText } from '@/components/World'
import { pilot } from '@/services/care'
import { desk } from '@/services/pilot'
import { readLocal,saveLocal } from '@/services/local'

async function snapshot(){
  const stamp=Date.now()
  const storage=saveLocal('probe',stamp,true)&&readLocal<number>('probe',0,true)===stamp
  let server='单机页面，跨设备请打开局域网站点'
  if(pilot){
    try{
      const first=await desk(true)
      server=first.user && first.user===(await desk(true)).user?'局域网会话正常':'请允许站点 Cookie'
    }catch{server='无法连接，请检查网段与证书'}
  }
  return [
    new Date(stamp).toLocaleString(),innerWidth+' × '+innerHeight,
    window.isSecureContext?'安全上下文':'普通上下文',server,
    storage?'会话存储可读写':'请勿依赖本机保存',
    navigator.clipboard?'有剪贴板接口':'请长按复制',
    'share' in navigator?'有系统分享接口':'可复制文字',
    navigator.mediaDevices?'有媒体设备接口，权限需在开播时自检':'请使用文字互动',
    'WebSocket' in window?'有房间连接接口':'仅测试清单与办事',
    matchMedia('(prefers-reduced-motion: reduce)').matches?'偏好减少动态效果':'常规动效',
  ].join(' · ')
}
export default function DeviceCheck(){
  const {setCurrentPage}=useNavigation()
  const [result,set]=useState('')
  return <details className="sheet"><summary>本机与局域网自检</summary>
    <p>只探测浏览器接口和会话连接，不启用相机、麦克风或定位。结果仅在本页展示。</p>
    <button className="light" onClick={async()=>set(await snapshot())}>检查这台设备</button>
    <button className="light" onClick={()=>setCurrentPage('checkup')}>打开双端自检</button>
    {result && <CopyText key={result} text={result}/>}
  </details>
}
