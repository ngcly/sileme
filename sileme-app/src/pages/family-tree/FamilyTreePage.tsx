import { PageHeader } from '@/components/layout/PageHeader'
import { pilot } from '@/services/care'
import Family from '@/pages/care/Family'
import { CareLink } from '@/components/CareLink'
import { useNavigation, useSoul } from '@/contexts'
import {Header} from '@/components/World'
import {Entry} from '@/components/Print'
import { Plus, Save,UserRound } from 'lucide-react'

export default function FamilyTreePage() {
  return pilot?<Family tree/>:<Example/>
}
function Example(){
  const { goBack,leaf,showLeaf } = useNavigation()
  const {
    familyMembers, aiGenerating, showAddMember, setShowAddMember,
    newMemberName, setNewMemberName, newMemberRelation, setNewMemberRelation,
    handleAiGenerate, handleAddFamilyMember,
  } = useSoul()
const generations = [1, 2, 3, 4]
    const genLabels: Record<number, string> = { 1: '祖父母辈', 2: '父母辈', 3: '本人', 4: '子女辈' }
    const current=familyMembers.find(m=>leaf==='member/'+m.id)
    if(current)return <main className="world"><Header title="成员资料"/><article className="paper">
      <h2>{current.name}</h2><p>{current.relation} · {genLabels[current.generation]} · 第 {current.generation} 代</p>
      <small>本机示例成员 · 不授予家庭馆访问权</small></article><CareLink page="memorial" title="家庭成员与权限"/></main>
    return (
      <div className="bg-surface min-h-screen pb-20">
        <PageHeader title="家庭树" onBack={goBack} right={<button disabled={aiGenerating}
          className="text-sm text-brand font-semibold" onClick={handleAiGenerate}>{aiGenerating?'生成中…':'模拟 AI 生成'}</button>}/>
        <div className="px-5"><CareLink page="memorial" title="家庭成员 · 局域网"/></div>
        <div className="world !min-h-0 !pb-0"><div className="filters"><button aria-pressed={!leaf} onClick={()=>leaf&&goBack()}>关系图</button><button aria-pressed={leaf==='list'} onClick={()=>showLeaf('list')}>成员列表</button></div></div>
        {!leaf&&<>
        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm overflow-x-auto">
            <div className="min-w-[280px]">
              {generations.map(gen => {
                const members = familyMembers.filter(m => m.generation === gen)
                if (members.length === 0) return null
                return (
                  <div key={gen}>
                    <div className="text-xs text-gray-400 text-center mb-2">{genLabels[gen]}</div>
                    <div className="flex justify-center gap-3 mb-1">
                      {members.map(member => (
                        <div
                          key={member.id}
                          className={`flex flex-col items-center px-3 py-2 rounded-xl min-w-[64px] ${
                            member.isUser
                              ? 'bg-brand text-white'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          <button aria-label={'查看'+member.name} onClick={()=>showLeaf('member/'+member.id)}><UserRound size={22}/></button>
                          <span className="text-xs font-medium mt-1 text-center leading-tight">{member.name}</span>
                          <span className={`text-[10px] mt-0.5 ${member.isUser ? 'text-white/70' : 'text-gray-400'}`}>
                            {member.relation}
                          </span>
                        </div>
                      ))}
                    </div>
                    {/* 连接线 */}
                    {gen < 4 && (
                      <div className="flex justify-center mb-2">
                        <div className="w-px h-5 bg-gray-300" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        </>}
        {leaf==='list'&&<>
        <div className="px-5 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">家族成员 ({familyMembers.length}人)</h3>
            <button
              onClick={() => setShowAddMember(!showAddMember)}
              className="flex items-center gap-1 text-brand text-sm"
            >
              <Plus className="w-4 h-4" />
              添加成员
            </button>
          </div>

          {showAddMember && (
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-3 space-y-3">
              <input
                value={newMemberName}
                onChange={e => setNewMemberName(e.target.value)}
                placeholder="姓名"
                className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
              />
              <div className="flex gap-2">
                {['祖父母辈(1)', '父母辈(2)', '兄弟姐妹(3)', '子女辈(4)'].map((label, i) => (
                  <button
                    key={i}
                    onClick={() => setNewMemberRelation(String(i + 1))}
                    className={`flex-1 py-2 rounded-xl text-xs transition-all ${
                      newMemberRelation === String(i + 1) ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAddFamilyMember}
                className="w-full py-3 bg-brand text-white rounded-xl text-sm font-medium"
              >
                确认添加
              </button>
            </div>
          )}

          <div className="world !min-h-0">{familyMembers.map(member=><Entry key={member.id} art={UserRound} title={member.name} desc={member.relation} tag={'第'+member.generation+'代'} onOpen={()=>showLeaf('member/'+member.id)}/>)}</div>
        </div>
        </>}
        <div className="px-5 mt-5">
          <button onClick={()=>{
            const lines=familyMembers.map(m=>[genLabels[m.generation],m.name,m.relation].join(' · '))
            const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}))
            const a=document.createElement('a')
            a.href=url
            a.download='本机家庭树.txt'
            a.click()
            setTimeout(()=>URL.revokeObjectURL(url),1000)
          }} className="w-full py-4 bg-brand text-white rounded-2xl font-medium flex items-center justify-center gap-2">
            <Save className="w-5 h-5" />
            导出族谱
          </button>
        </div>
      </div>
    )
}
