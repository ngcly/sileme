import { useState } from 'react'
import { Send, X } from 'lucide-react'

interface ConsultantChatModalProps {
  onClose: () => void
}

export function ConsultantChatModal({ onClose }: ConsultantChatModalProps) {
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
        { from: 'agent', text: '感谢您的咨询，我们的顾问正在为您处理，请稍候。', time: '刚刚' },
      ])
    }, 1200)
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white text-lg font-bold">在线咨询</h2>
            <p className="text-white/60 text-xs mt-0.5">专属顾问 · 24小时在线</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-100">
        <div className="w-10 h-10 bg-[#2E4E7E]/10 rounded-full flex items-center justify-center text-xl">
          👩
        </div>
        <div>
          <p className="text-sm font-medium text-gray-800">客服小王</p>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-xs text-gray-400">在线</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {chatMessages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.from === 'user'
                  ? 'bg-[#2E4E7E] text-white rounded-tr-sm'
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
          className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
        />
        <button
          onClick={sendChat}
          className="w-10 h-10 bg-[#2E4E7E] rounded-full flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  )
}
