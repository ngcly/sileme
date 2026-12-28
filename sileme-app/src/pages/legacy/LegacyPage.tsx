import { useState } from 'react'
import { ChevronRight, Edit3, Plus, X } from 'lucide-react'
import { useNavigation, usePlanning, useSoul } from '@/contexts'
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
  const { setCurrentPage, prevPage } = useNavigation()
  const { legacyItems, saveLegacyItem, deleteLegacyItem } = usePlanning()
  const { LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META } = useSoul()

  const [formOpen, setFormOpen] = useState(false)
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
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage(prevPage)} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">数字遗产</h1>
          </div>
          <span className="text-white/60 text-sm">{legacyItems.length} 项资产</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['社交账号', '金融账户', '虚拟资产'].map((type) => {
            const count = legacyItems.filter((i) => i.type === type).length
            const meta = LEGACY_TYPE_META[type]
            return (
              <div key={type} className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-xl mb-0.5">{meta.emoji}</div>
                <div className="text-white font-bold text-lg leading-none">{count}</div>
                <div className="text-white/60 text-xs mt-0.5">{type}</div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="px-5 mt-4 space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['全部', ...LEGACY_TYPES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs transition-all ${
                filter === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'
              }`}
            >
              {cat === '全部' ? '全部' : `${LEGACY_TYPE_META[cat]?.emoji} ${cat}`}
            </button>
          ))}
        </div>

        {formOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-purple-400">
            <h3 className="font-medium text-gray-800 mb-4">
              {editingId ? '编辑数字资产' : '添加数字资产'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">资产类型</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, type: t }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        form.type === t ? 'bg-[#2E4E7E] text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {LEGACY_TYPE_META[t]?.emoji} {t}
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
                  密码提示（选填，不要填明文密码）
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

        {filteredLegacy.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-sm">暂无{filter === '全部' ? '' : filter}资产</p>
          </div>
        )}

        {filteredLegacy.map((item) => {
          const meta = LEGACY_TYPE_META[item.type] ?? LEGACY_TYPE_META['其他']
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
                      className={`w-12 h-12 ${meta.bg} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}
                    >
                      {meta.emoji}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-gray-800">{item.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${meta.bg} ${meta.color}`}>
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
                          🔑 密码提示：{item.passwordHint}
                        </p>
                      )}
                      {item.notes && <p className="text-xs text-gray-400 mt-1">📝 {item.notes}</p>}
                    </div>

                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button onClick={() => openEdit(item)} className="text-[#2E4E7E]">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteId(item.id)} className="text-red-400">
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
            className="w-full py-4 border-2 border-dashed border-purple-400 text-purple-500 rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加数字资产
          </button>
        )}

        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <h4 className="font-medium text-amber-800 mb-1 text-sm">🔒 安全说明</h4>
          <p className="text-xs text-amber-700">
            账户信息采用加密存储。请勿直接填写明文密码，建议使用密码提示。您可随时修改或删除资产记录。
          </p>
        </div>
      </div>
    </div>
  )
}
