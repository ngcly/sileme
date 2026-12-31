import { Illustration } from '@/components/Print'
import { pilot } from '@/services/care'
import Book from '@/pages/care/Book'
import { useState } from 'react'
import { Edit3, Plus, X } from 'lucide-react'
import { useNavigation, usePlanning, useSoul } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import type { LegacyItem } from '@/types'

const EMPTY_LEGACY: Omit<LegacyItem, 'id'> = {
  type: '社交账号',
  name: '',
  account: '',
  method: '指定继承人',
  notes: '',
  passwordHint: '',
  inheritTo: '',
}

export default function LegacyPage() {
  return pilot?<Book section="legacy"/>:<LocalDraft/>
}
function LocalDraft(){
  const { goBack,leaf,showLeaf } = useNavigation()
  const { legacyItems, saveLegacyItem, deleteLegacyItem } = usePlanning()
  const { LEGACY_TYPES, LEGACY_METHODS } = useSoul()

  const formOpen=leaf==='edit'
  const setFormOpen=(open:boolean)=>open?showLeaf('edit'):goBack()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<LegacyItem, 'id'>>(EMPTY_LEGACY)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [filter, setFilter] = useState('全部')

  const filteredLegacy =
    filter === '全部' ? legacyItems : legacyItems.filter((i) => i.type === filter)

  const openAdd = () => {
    setEditingId(null)
    setForm(EMPTY_LEGACY)
    setFormOpen(true)
  }

  const openEdit = (item: LegacyItem) => {
    setEditingId(item.id)
    setForm({
      type: item.type,
      name: item.name,
      account: item.account,
      method: item.method,
      notes: item.notes ?? '',
      passwordHint: item.passwordHint ?? '',
      inheritTo: item.inheritTo ?? '',
    })
    setFormOpen(true)
  }

  const handleSave = () => {
    saveLegacyItem(form, editingId)
    setFormOpen(false)
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    deleteLegacyItem(id)
    setDeleteId(null)
  }

  return (
    <div className="bg-surface min-h-screen pb-24">
      <PageHeader
        title={formOpen?(editingId?'编辑':'新增')+'数字资产':'数字遗产'}
        onBack={goBack}
        right={<span className="text-white/60 text-sm">{legacyItems.length} 项资产</span>}
      >
        {!formOpen&&<div className="grid grid-cols-3 gap-2 mt-4">
          {['社交账号', '金融账户', '虚拟资产'].map((type) => {
            const count = legacyItems.filter((i) => i.type === type).length

            return (
              <div key={type} className="bg-white/10 rounded-xl p-3 text-center">

                <div className="text-white font-bold text-lg leading-none">{count}</div>
                <div className="text-white/60 text-xs mt-0.5">{type}</div>
              </div>
            )
          })}
        </div>}
      </PageHeader>

      <div className="px-5 mt-4 space-y-4">
        {!formOpen&&<div className="flex gap-2 flex-wrap pb-1">
          {['全部', ...LEGACY_TYPES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex-shrink-0 px-3 py-1.5 rounded text-xs transition-all ${
                filter === cat ? 'bg-brand text-white' : 'bg-white text-gray-600 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>}

        {formOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand/25">
            <div className="folio"><Illustration name="seal"/><small>本机演示 · 请只填写虚构资料</small></div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">资产类型</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, type: t }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        form.type === t ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">资产名称 *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="微信 / 支付宝…"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">账户信息 *</label>
                  <input
                    value={form.account}
                    onChange={(e) => setForm((f) => ({ ...f, account: e.target.value }))}
                    placeholder="手机号 / ID / 邮箱"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">继承方式</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_METHODS.map((m) => (
                    <button
                      key={m}
                      onClick={() => setForm((f) => ({ ...f, method: m }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        form.method === m ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">继承人姓名</label>
                <input
                  value={form.inheritTo}
                  onChange={(e) => setForm((f) => ({ ...f, inheritTo: e.target.value }))}
                  placeholder="输入继承人或受赠人姓名"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">
                  演示备注（勿填写任何密码或线索）
                </label>
                <input
                  value={form.passwordHint}
                  onChange={(e) => setForm((f) => ({ ...f, passwordHint: e.target.value }))}
                  placeholder="例：生日后四位、宠物名字…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">备注（选填）</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="其他需要交代的事项…"
                  rows={2}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none"
                />
              </div>

              <div className="flex gap-3 pt-1">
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
                  disabled={!form.name.trim() || !form.account.trim()}
                  className="flex-1 py-3 bg-purple-500 text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {!formOpen&&filteredLegacy.length === 0 && (
          <div className="folio"><Illustration name="folder"/><div><strong>暂无{filter === '全部' ? '' : filter}资产</strong>
            <small>可记录资产分类、交接方式与接收人。</small></div></div>
        )}

        {!formOpen&&filteredLegacy.map((item) => {

          return (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {deleteId === item.id ? (
                <div className="p-4">
                  <p className="text-gray-700 text-sm text-center mb-3">
                    确认删除「{item.name}」？此操作不可恢复。
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setDeleteId(null)}
                      className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium"
                    >
                      确认删除
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                    >
                      <Illustration name="folder"/>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-gray-800">{item.name}</span>
                        <span className="text-xs border px-2 py-0.5 rounded text-brand">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5 truncate">账户：{item.account}</p>
                      <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                        <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">
                          {item.method}
                        </span>
                        {item.inheritTo && (
                          <span className="text-xs text-gray-400">→ {item.inheritTo}</span>
                        )}
                      </div>
                      {item.passwordHint && (
                        <p className="text-xs text-amber-600 mt-1.5 flex items-center gap-1">
                          演示备注 · {item.passwordHint}
                        </p>
                      )}
                      {item.notes && <p className="text-xs text-gray-400 mt-1">备注 · {item.notes}</p>}
                    </div>

                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button aria-label="编辑数字资产" onClick={() => openEdit(item)} className="text-brand">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button aria-label="删除数字资产" onClick={() => setDeleteId(item.id)} className="text-red-400">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {!formOpen && (
          <button
            onClick={openAdd}
            className="w-full py-3 bg-brand text-white rounded font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加数字资产
          </button>
        )}

        <div className="border-t border-current/20 pt-3 text-sm">
          <h4 className="font-editorial font-semibold mb-1">安全说明</h4>
          <p className="text-sm text-gray-500">
            仅在本次会话演示，请勿填写真实账号、密码或密码提示。
          </p>
        </div>
      </div>
    </div>
  )
}
