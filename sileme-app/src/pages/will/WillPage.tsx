import { Illustration } from '@/components/Print'
import { pilot } from '@/services/care'
import Book from '@/pages/care/Book'
import { useState } from 'react'
import { Edit3, Plus, X } from 'lucide-react'
import { useNavigation, usePlanning } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import type { Will } from '@/types'

const EMPTY_WILL = { title: '', content: '' }

export default function WillPage() {
  return pilot?<Book section="will"/>:<LocalDraft/>
}
function LocalDraft(){
  const { goBack,leaf,showLeaf } = useNavigation()
  const { wills, saveWill, deleteWill, setActiveWill } = usePlanning()

  const formOpen=leaf==='edit'
  const setFormOpen=(open:boolean)=>open?showLeaf('edit'):goBack()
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
    <div className="bg-surface min-h-screen pb-20">
      <PageHeader
        title={formOpen?(editingId?'编辑':'新增')+'遗嘱':'遗嘱草稿'}
        onBack={goBack}
        right={<span className="text-white/60 text-sm">{wills.length} 份</span>}
      />

      <div className="p-5 space-y-4">
        {!formOpen&&!wills.length&&<div className="folio"><Illustration name="folder"/>
          <div><strong>还没有草稿</strong><small>可以分开写下几份想法，再选一份作为首选。</small></div></div>}
        {formOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand/25">
            <div className="folio"><Illustration name="folder"/><small>本机演示 · 请只填写虚构资料</small></div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱标题</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="例：主遗嘱、补充遗嘱…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none border border-transparent focus:border-brand"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱内容</label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  placeholder="请详细描述您的财产分配意愿及其他遗嘱内容…"
                  rows={5}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none border border-transparent focus:border-brand"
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
                  className="flex-1 py-3 bg-brand text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {!formOpen&&wills.map((will) => (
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
                            首选草稿
                          </span>
                        ) : (
                          <span className="bg-gray-100 text-gray-400 text-xs px-2 py-0.5 rounded-full">
                            备选草稿
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        创建 {will.createdAt} · 更新 {will.updatedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 ml-2">
                      <button aria-label="编辑遗嘱" onClick={() => openEdit(will)} className="text-brand">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button aria-label="删除遗嘱" onClick={() => setDeleteId(will.id)} className="text-red-400">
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
                      className="text-xs text-brand mt-1"
                    >
                      {expandId === will.id ? '收起' : '展开全文'}
                    </button>
                  )}
                </div>


                <div className="border-t border-gray-100 flex">
                  {!will.isActive && (
                    <button
                      onClick={() => setActiveWill(will.id)}
                      className="flex-1 py-3 text-sm text-brand font-medium"
                    >
                      设为首选草稿
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ))}

        {!formOpen && (
          <button
            onClick={openAdd}
            className="w-full py-3 bg-brand text-white rounded font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加新遗嘱
          </button>
        )}

        <div className="border-t border-current/20 pt-3 text-sm">
          <h4 className="font-editorial font-semibold mb-1">重要提示</h4>
          <p className="text-sm text-gray-500">仅供整理思路，不提供遗嘱订立、公证或存证服务。</p>
        </div>
      </div>
    </div>
  )
}
