import { useState } from 'react'
import { PhoneCall } from 'lucide-react'
import { useProfile } from '@/contexts'
import { CopyText, Header, LinkRow } from '@/components/World'
import { GuardStatus } from '@/components/CareLink'
import { readLocal, checkinKey } from '@/services/local'

export default function CheckInPage(){
  const {checkedInToday:done,checkInStreak,handleDailyCheckIn,checkError}=useProfile()
  const [message,edit]=useState('我今天一切都好，给你报个平安。')
  return <main className="world"><Header title="签到报平安"/>
    <section className="sheet"><strong>{done?'本机已签到 '+readLocal(checkinKey,{time:''}).time:'今日尚未签到'}</strong>
      <p>连续 {checkInStreak} 天</p><small>本机签到不计入亲友守护，不会自动通知。</small>
      {!done&&<button className="solid" onClick={handleDailyCheckIn}>本机签到</button>}
      {checkError&&!done&&<p role="alert">本机保存失败，请重试。</p>}</section>
    <h2>给亲友写条消息</h2><textarea aria-label="平安消息" value={message} onChange={e=>edit(e.target.value)}/>
    <small>复制后请自行发送</small>{message.trim()&&<CopyText key={message} text={message} preview={false}/>}
    <GuardStatus/><div className="rows">
      <LinkRow icon={PhoneCall} title="紧急联络" page="emergency"/>
    </div>
  </main>
}
