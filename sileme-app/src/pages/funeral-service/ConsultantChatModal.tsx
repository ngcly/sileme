import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import {useService} from '@/contexts'
import {partner,detail,options} from '@/pages/coordination/data'
import { Send } from 'lucide-react'

interface ConsultantChatModalProps {
  onClose: () => void
}

export function ConsultantChatModal({ onClose }: ConsultantChatModalProps) {
  const {consultation:{area,subject,phase,chosen,quote}}=useService()
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { from: 'agent', text: '您好，我是您的专属服务顾问。请问有什么可以帮助您？', time: '刚刚' },
  ])

  const sendChat = () => {
    if (!chatInput.trim()) return
    const userMsg = { from: 'user', text: chatInput.trim(), time: '刚刚' }
    setChatMessages((prev) => [...prev, userMsg])
    setChatInput('')
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { from: 'agent', text: '已收到这条演示消息。向机构咨询时，可以先问清服务范围、可选项目和分项费用。', time: '刚刚' },
      ])
    }, 1200)
  }

  return (
    <main className="advisor flex flex-col h-dvh">
      <PageHeader title="在线咨询" onBack={onClose} subtitle="模拟顾问 · 预设回答，不会联系真人。请使用虚构资料。"/>
      <div className="px-5 py-3 text-sm text-brand">{partner[area]??'一般咨询'} · {detail[subject]?.[0]}
        {phase!=='ready'&&<p>{options.filter((_,i)=>chosen.includes(i)).map(o=>o[0]).join('、')}</p>}
        {quote&&<p>{quote}</p>}</div>
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {chatMessages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.from === 'user'
                  ? 'bg-brand text-white rounded-tr-sm'
                  : 'bg-gray-100 text-gray-800 rounded-tl-sm'
              }`}
            >
              <p>{msg.text}</p>
              <p
                className={`text-[10px] mt-1 ${
                  msg.from === 'user' ? 'text-white/60' : 'text-gray-400'
                }`}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-100 px-4 py-3 flex items-center gap-3 bg-white">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendChat()}
          placeholder="输入消息..."
          className="min-w-0 flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
        />
        <button
          aria-label="发送消息"
          onClick={sendChat}
          className="w-10 h-10 bg-brand rounded-full flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </main>
  )
}
