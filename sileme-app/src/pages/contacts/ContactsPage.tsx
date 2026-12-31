import { Illustration } from '@/components/Print'
import { GuardStatus } from '@/components/CareLink'
import { useState } from 'react'
import { Edit3, Plus, X } from 'lucide-react'
import { useNavigation, usePlanning } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import type { EmergencyContact } from '@/types'

const EMPTY_CONTACT = { name: '', relationship: '', phone: '', email: '', isPrimary: false }

export default function ContactsPage() {
  const { goBack,leaf,showLeaf } = useNavigation()
  const {
    emergencyContacts,
    saveContact,
    deleteContact,
    setPrimaryContact,
    moveContactUp,
  } = usePlanning()

  const formOpen=leaf==='edit'
  const setFormOpen=(open:boolean)=>open?showLeaf('edit'):goBack()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY_CONTACT)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const openAdd = () => {
    setEditingId(null)
    setForm(EMPTY_CONTACT)
    setFormOpen(true)
  }

  const openEdit = (c: EmergencyContact) => {
    setEditingId(c.id)
    setForm({
      name: c.name,
      relationship: c.relationship,
      phone: c.phone,
      email: c.email,
      isPrimary: c.isPrimary,
    })
    setFormOpen(true)
  }

  const invalidPhone = !!form.phone.trim() && !/^(?:[0-9]{11}|000-0000)$/.test(form.phone.trim())
  const handleSave = () => {
    if (invalidPhone) return
    saveContact(form, editingId)
    setFormOpen(false)
    setEditingId(null)
    setForm(EMPTY_CONTACT)
  }

  const handleDelete = (id: string) => {
    deleteContact(id)
    setDeleteId(null)
  }

  return (
    <div className="bg-surface min-h-screen pb-20">
      <PageHeader
        title={formOpen?(editingId?'编辑':'新增')+'联系人':'紧急联系人'}
        onBack={goBack}
        right={<span className="text-white/60 text-sm">{emergencyContacts.length} 人</span>}
      />


      <div className="p-5 space-y-3">{!formOpen&&<><div className="world !min-h-0 !p-0"><GuardStatus/></div>
        {!emergencyContacts.length&&<div className="folio"><Illustration name="directory"/><div><strong>本机联系簿</strong><small>可先载入示例，练习核对联系人。</small></div></div>}
        {!formOpen&&!emergencyContacts.length && <button className="w-full p-3 text-brand" onClick={()=>saveContact({ ...EMPTY_CONTACT, name:"林晓", relationship:"姐姐", phone:"000-0000",isPrimary:true },null)}>载入示例联系人 · 林晓</button>}
        <p className="text-xs text-gray-400">可上移调整显示顺序。仅供演示，不会拨号或通知他人。</p></>}

        {formOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand/25">
            <div className="folio"><Illustration name="directory"/><small>本机演示 · 请只填写虚构资料</small></div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name" className="text-sm text-gray-500 mb-1 block">姓名 *</label>
                  <input
                    id="contact-name" required value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="联系人姓名"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-relationship" className="text-sm text-gray-500 mb-1 block">关系</label>
                  <input
                    id="contact-relationship" value={form.relationship}
                    onChange={(e) => setForm((f) => ({ ...f, relationship: e.target.value }))}
                    placeholder="配偶/子女/父母…"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-phone" className="text-sm text-gray-500 mb-1 block">手机号 *</label>
                <input
                  id="contact-phone" required value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="11位虚构号码或 000-0000"
                  aria-invalid={invalidPhone} aria-describedby={invalidPhone ? "contact-number-error" : undefined}
                  type="tel"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
                {invalidPhone && <p id="contact-number-error" className="text-sm text-alert">请填 11 位虚构号码或演示号码 000-0000。</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm text-gray-500 mb-1 block">邮箱（选填）</label>
                <input
                  id="contact-email" value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="email@example.com"
                  type="email"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>
              <button
                onClick={() => setForm((f) => ({ ...f, isPrimary: !f.isPrimary }))}
                className={`w-full py-3 rounded-xl text-sm font-medium border-2 transition-all ${
                  form.isPrimary
                    ? 'border-red-400 bg-red-50 text-red-600'
                    : 'border-gray-200 text-gray-500'
                }`}
              >
                {form.isPrimary ? '✓ 已设为主要联系人' : '设为主要联系人'}
              </button>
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
                  disabled={!form.name.trim() || !form.phone.trim() || invalidPhone}
                  className="flex-1 py-3 bg-green-500 text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {!formOpen&&emergencyContacts.map((contact, index) => (
          <div key={contact.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {deleteId === contact.id ? (
              <div className="p-4">
                <p className="text-gray-700 text-sm text-center mb-3">
                  确认删除联系人「{contact.name}」？
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteId(null)}
                    className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => handleDelete(contact.id)}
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
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                      contact.isPrimary
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                    }`}
                  >
                    {contact.isPrimary ? '主' : index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-800">{contact.name}</span>
                      {contact.isPrimary && (
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">
                          主要联系人
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{contact.relationship}</p>
                    <p className="text-sm text-gray-600 mt-1">电话 · {contact.phone}</p>
                    {contact.email && <p className="text-xs text-gray-400 mt-0.5">邮箱 · {contact.email}</p>}
                  </div>

                  <div className="flex flex-col gap-2 ml-1">
                    <button aria-label="编辑联系人" onClick={() => openEdit(contact)} className="text-brand">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button aria-label="删除联系人" onClick={() => setDeleteId(contact.id)} className="text-red-400">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                  {!contact.isPrimary && (
                    <button
                      onClick={() => setPrimaryContact(contact.id)}
                      className="flex-1 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-medium"
                    >
                      设为主要
                    </button>
                  )}
                  {index > 0 && (
                    <button
                      onClick={() => moveContactUp(contact.id)}
                      className="flex-1 py-2 bg-gray-100 text-gray-500 rounded-xl text-xs"
                    >
                      ↑ 上移顺序
                    </button>
                  )}
                  <button
                    onClick={() => openEdit(contact)}
                    className="flex-1 py-2 bg-brand/10 text-brand rounded-xl text-xs"
                  >
                    编辑
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {!formOpen && (
          <button
            onClick={openAdd}
            className="w-full py-3 bg-brand text-white rounded font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加紧急联系人
          </button>
        )}

        <div className="border-t border-current/20 pt-3 text-sm">
          <p className="text-sm text-gray-500">本机联系人与亲友守护分别管理。需要站内互报平安时，请前往亲友守护邀请对方。</p>
        </div>
      </div>
    </div>
  )
}
