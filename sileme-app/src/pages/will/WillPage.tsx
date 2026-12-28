import { useState } from 'react'
import { ChevronRight, Edit3, Plus, X } from 'lucide-react'
import { useNavigation, usePlanning } from '@/contexts'
import type { Will } from '@/types'

const EMPTY_WILL = { title: '', content: '' }

export default function WillPage() {
  const { setCurrentPage } = useNavigation()
  const { wills, saveWill, deleteWill, setActiveWill, verifyWillOnBlockchain } = usePlanning()

  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY_WILL)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [expandId, setExpandId] = useState<string | null>(null)

  const openAdd = () => {
    setEditingId(null)
    setForm(EMPTY_WILL)
    setFormOpen(true)
  }

  const openEdit = (will: Will) => {
    setEditingId(will.id)
    setForm({ title: will.title, content: will.content })
    setFormOpen(true)
  }

  const handleSave = () => {
    saveWill(form, editingId)
    setFormOpen(false)
    setEditingId(null)
    setForm(EMPTY_WILL)
  }

  const handleDelete = (id: string) => {
    deleteWill(id)
    setDeleteId(null)
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('planning')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">遗嘱管理</h1>
          </div>
          <span className="text-white/60 text-sm">{wills.length} 份</span>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {formOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-[#2E4E7E]">
            <h3 className="font-medium text-gray-800 mb-4">{editingId ? '编辑遗嘱' : '新增遗嘱'}</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱标题</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="例：主遗嘱、补充遗嘱…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none border border-transparent focus:border-[#2E4E7E]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱内容</label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  placeholder="请详细描述您的财产分配意愿及其他遗嘱内容…"
                  rows={5}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none border border-transparent focus:border-[#2E4E7E]"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setFormOpen(false)
                    setEditingId(null)
                  }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  disabled={!form.title.trim() || !form.content.trim()}
                  className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {wills.map((will) => (
          <div key={will.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {deleteId === will.id ? (
              <div className="p-5">
                <p className="text-gray-700 text-sm mb-4 text-center">
                  确认删除《{will.title}》？此操作不可恢复。
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteId(null)}
                    className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => handleDelete(will.id)}
                    className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-medium"
                  >
                    确认删除
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-medium text-gray-800">{will.title}</h3>
                        {will.isActive ? (
                          <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full">
                            生效中
                          </span>
                        ) : (
                          <span className="bg-gray-100 text-gray-400 text-xs px-2 py-0.5 rounded-full">
                            未生效
                          </span>
                        )}
                        {will.blockchainStatus === 'verified' && (
                          <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span>⛓</span> 链上存证
                          </span>
                        )}
                        {will.blockchainStatus === 'pending' && (
                          <span className="bg-yellow-50 text-yellow-600 text-xs px-2 py-0.5 rounded-full">
                            上链中…
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        创建 {will.createdAt} · 更新 {will.updatedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 ml-2">
                      <button onClick={() => openEdit(will)} className="text-[#2E4E7E]">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteId(will.id)} className="text-red-400">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p
                    className={`text-sm text-gray-600 leading-relaxed ${
                      expandId === will.id ? '' : 'line-clamp-2'
                    }`}
                    onClick={() => setExpandId(expandId === will.id ? null : will.id)}
                  >
                    {will.content}
                  </p>
                  {will.content.length > 60 && (
                    <button
                      onClick={() => setExpandId(expandId === will.id ? null : will.id)}
                      className="text-xs text-[#2E4E7E] mt-1"
                    >
                      {expandId === will.id ? '收起' : '展开全文'}
                    </button>
                  )}
                </div>

                {will.blockchainStatus === 'verified' && will.blockchainTxHash && (
                  <div className="px-5 pb-3 text-xs text-gray-400 font-mono break-all">
                    TX: {will.blockchainTxHash}
                  </div>
                )}

                <div className="border-t border-gray-100 flex">
                  {!will.isActive && (
                    <button
                      onClick={() => setActiveWill(will.id)}
                      className="flex-1 py-3 text-sm text-[#2E4E7E] font-medium"
                    >
                      设为生效遗嘱
                    </button>
                  )}
                  {(!will.blockchainStatus || will.blockchainStatus === 'none') && (
                    <button
                      onClick={() => verifyWillOnBlockchain(will.id)}
                      className={`flex-1 py-3 text-sm text-blue-600 font-medium ${
                        !will.isActive ? 'border-l border-gray-100' : ''
                      }`}
                    >
                      ⛓ 区块链存证
                    </button>
                  )}
                  {will.blockchainStatus === 'pending' && (
                    <div className="flex-1 py-3 text-sm text-yellow-500 text-center">上链中…</div>
                  )}
                  {will.blockchainStatus === 'verified' && (
                    <div className="flex-1 py-3 text-sm text-blue-500 text-center">✓ 已上链存证</div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}

        {!formOpen && (
          <button
            onClick={openAdd}
            className="w-full py-4 border-2 border-dashed border-[#2E4E7E] text-[#2E4E7E] rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加新遗嘱
          </button>
        )}

        <div className="bg-yellow-50 rounded-2xl p-4 border border-yellow-200">
          <h4 className="font-medium text-yellow-800 mb-1">⚠️ 重要提示</h4>
          <p className="text-sm text-yellow-700">遗嘱需经公证才具法律效力，建议咨询专业律师。</p>
        </div>
      </div>
    </div>
  )
}
