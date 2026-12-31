import { Illustration } from '@/components/Print'
import { PageHeader } from '@/components/layout/PageHeader'
import { useNavigation, useExplore } from '@/contexts'
import { counselors, supportGroups, selfHelpTools, emotionOptions } from '@/mock/soul'
import { Header } from '@/components/World'
import { Check, Star, X, Users, NotebookPen, Video, Phone, MessageSquare, CloudRain, Cloud, Sun, Wind, Compass } from 'lucide-react'

export default function CounselPage() {
  const { goBack, setCurrentPage,leaf,showLeaf } = useNavigation()
  const {
    counselEmotion, setCounselEmotion, counselActiveTab, setCounselActiveTab,
    setCounselingCounselorId, counselingMode, setCounselingMode,
    counselingNote, setCounselingNote, setCounselingDone,
  } = useExplore()

  const [counselingCounselorId,step]=leaf.split('/')
  const feelings=[<CloudRain/>,<Wind/>,<Compass/>,<Cloud/>,<Sun/>]
  const tool=counselingCounselorId==='tool'?selfHelpTools[Number(step)]:null
  const group=counselingCounselorId==='group'?supportGroups.find(g=>g.id===step):null
  if(tool||group)return <main className="world"><Header title={tool?.title||group?.name||'支持资源'}/>
    <article className="paper"><small>{tool?'工具预览 · '+tool.duration:'模拟小组 · '+group?.meetTime}</small>
      <h2>{tool?.title||group?.name}</h2><p>{tool?.desc||group?.desc}</p>
      {group&&<p>{group.members} 位成员 · 仅展示活动安排，未开放报名。</p>}
      {tool&&step==='1'&&<label>今天想写下什么？<textarea className="block w-full" rows={6} placeholder="离开此页后清空，不会发送或保存。"/></label>}
      {tool&&step==='2'&&<small>仅展示介绍，无音频播放。</small>}
    </article>
    <button className="light" onClick={()=>setCurrentPage('life-station')}>亲友陪伴与支持资源</button>
  </main>
  const counselingDone=step==='done'
  return (
    <div className="counsel bg-surface min-h-screen pb-24">
      <PageHeader title="心理援助" onBack={goBack} subtitle="模拟资料 · 无真人在线，不会发起预约或产生费用"/>
      {!leaf&&<>
      <div className="mx-5 mt-3 bg-white rounded-2xl shadow-sm p-4 mb-4">
        <p className="text-gray-700 font-medium text-sm mb-3">今天，您感觉怎么样？</p>
        <div className="flex flex-wrap justify-between">
          {emotionOptions.map((e,i) => (
            <button
              key={e.label}
              onClick={() => setCounselEmotion(counselEmotion === e.label ? '' : e.label)}
              className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-xl transition-colors ${counselEmotion === e.label ? 'bg-alert/10' : ''}`}
            >
              <span className="text-2xl">{feelings[i]}</span>
              <span className={`text-xs ${counselEmotion === e.label ? 'text-alert font-medium' : 'text-gray-400'}`}>{e.label}</span>
            </button>
          ))}
        </div>
        {counselEmotion && (() => {
          const matched = emotionOptions.find(e => e.label === counselEmotion)
          return matched ? (
            <div className="mt-3 bg-alert/5 rounded-xl p-3">
              <p className="text-alert text-xs leading-relaxed">{matched.tip}</p>
            </div>
          ) : null
        })()}
      </div>

      <button className="p-5 text-brand" onClick={()=>setCurrentPage('life-station')}>到生命驿站查找专业支持</button>

      {/* Tabs */}
      <div className="flex mx-5 mb-4 bg-white rounded-2xl shadow-sm p-1 gap-1">
        {([
          { key: 'consult', label: '咨询演示' },
          { key: 'tools',   label: '自助工具' },
          { key: 'groups',  label: '支持小组' },
        ] as const).map(t => (
          <button
            key={t.key}
            onClick={() => setCounselActiveTab(t.key)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${counselActiveTab === t.key ? 'bg-brand text-white' : 'text-gray-500'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 咨询演示 tab */}
      {counselActiveTab === 'consult' && (
        <div className="px-5 space-y-3">
          {counselors.map(c => (
            <div key={c.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center text-3xl flex-shrink-0"><Illustration name="chairs"/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-800">{c.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${c.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      {c.isOnline ? '在线示例' : '预约示例'}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{c.specialty}</div>
                  <div className="flex items-center gap-1 mt-1.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3 h-3 ${s <= Math.floor(c.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">{c.rating} · 从业{c.experience} · {c.sessions}次</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => { showLeaf(c.id);setCounselingCounselorId(c.id); setCounselingMode('text'); setCounselingNote(''); setCounselingDone(false) }}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${c.isOnline ? 'bg-alert text-white' : 'bg-gray-100 text-gray-400'}`}
                >
                  预览咨询
                </button>
                <button
                  onClick={() => { showLeaf(c.id+'/appointment');setCounselingCounselorId(c.id); setCounselingMode('text'); setCounselingNote(''); setCounselingDone(false) }}
                  className="flex-1 py-2 border border-alert text-alert rounded-xl text-sm font-medium"
                >
                  预览预约
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 自助工具 tab */}
      {counselActiveTab === 'tools' && (
        <div className="px-5 space-y-3">
          {selfHelpTools.map((tool, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 text-brand`}>
                <NotebookPen/>
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-800">{tool.title}</div>
                <div className="text-gray-400 text-xs mt-0.5 leading-relaxed">{tool.desc}</div>
                <div className={`text-xs mt-1 font-medium text-brand`}>{tool.duration}</div>
              </div>
              <button onClick={()=>showLeaf("tool/"+i)} className="w-16 py-2 bg-gray-50 text-gray-600 rounded-xl text-xs font-medium flex-shrink-0">
                打开
              </button>
            </div>
          ))}
          <button className="text-brand py-3" onClick={()=>setCurrentPage("life-edu")}>家庭共读与生命教育 →</button>
        </div>
      )}

      {/* 支持小组 tab */}
      {counselActiveTab === 'groups' && (
        <div className="px-5 space-y-3">
          <p className="text-gray-400 text-xs">模拟小组 · 未接入加入功能</p>
          {supportGroups.map(g => (
            <div key={g.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-2xl flex-shrink-0"><Users/></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{g.name}</div>
                  <div className="text-gray-400 text-xs mt-0.5 leading-relaxed">{g.desc}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>{g.members} 人</span>
                  <span>{g.meetTime}</span>
                </div>
                <button className="text-brand text-sm" onClick={()=>showLeaf('group/'+g.id)}>查看安排</button>
              </div>
            </div>
          ))}
          <div className="bg-alert/5 rounded-2xl p-4 mt-2">
            <p className="text-alert text-sm font-medium mb-1">一对一倾诉</p>
            <p className="text-gray-500 text-xs leading-relaxed">此处只有示例对话，请勿填写真实隐私。</p>
          </div>
        </div>
      )}

      </>}
      {counselingCounselorId && !counselingDone && (() => {
        const c = counselors.find(x => x.id === counselingCounselorId)
        if (!c) return null
        return (
          <div className="world">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">

              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">{step==='appointment'?'模拟预约预览':'模拟咨询预览'}</h2>
                <button aria-label="关闭" onClick={() => goBack()} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              {/* 咨询师信息 */}
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 mb-4">
                <span className="text-2xl"><Illustration name="chairs"/></span>
                <div>
                  <div className="font-medium text-gray-800 text-sm">{c.name}</div>
                  <div className="text-gray-400 text-xs">{c.specialty}</div>
                </div>
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${c.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {c.isOnline ? '在线示例' : '预约示例'}
                </span>
              </div>
              {/* 咨询方式 */}
              <p className="text-gray-500 text-sm mb-2">咨询方式</p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {([
                  { key: 'text' as const, label: '图文咨询', icon:<MessageSquare size={16}/> },
                  { key: 'video' as const, label: '视频咨询', icon:<Video size={16}/> },
                  { key: 'phone' as const, label: '电话咨询', icon:<Phone size={16}/> },
                ]).map(m => (
                  <button
                    key={m.key}
                    onClick={() => setCounselingMode(m.key)}
                    className={`py-3 rounded-xl border text-sm flex flex-col items-center gap-1 transition-colors ${counselingMode === m.key ? 'bg-alert border-alert text-white' : 'border-gray-200 text-gray-600'}`}
                  >
                    <span>{m.icon}</span>
                    <span className="text-xs">{m.label}</span>
                  </button>
                ))}
              </div>
              {/* 简述 */}
              <p className="text-gray-500 text-sm mb-2">简要描述您的困扰（可选）</p>
              <textarea
                value={counselingNote}
                onChange={e => setCounselingNote(e.target.value)}
                placeholder="例如：最近失去了亲人，情绪很低落..."
                rows={3}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-800 placeholder-gray-300 outline-none resize-none mb-4"
              />
              <button
                onClick={() => {setCounselingDone(true);showLeaf(c.id+'/done',true)}}
                className="w-full py-3 bg-alert text-white rounded-xl font-medium"
              >
                {c.isOnline ? '模拟咨询' : '模拟预约'}
              </button>
            </div>
          </div>
        )
      })()}

      {/* 咨询成功 */}
      {counselingDone && (() => {
        const c = counselors.find(x => x.id === counselingCounselorId)
        if (!c) return null
        const modeLabel = { text: '图文咨询', video: '视频咨询', phone: '电话咨询' }[counselingMode]
        return (
          <div className="world">
            <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="font-bold text-gray-800 text-xl mb-1">
                {c.isOnline ? '模拟咨询预览' : '模拟预约预览'}
              </h2>
              <p className="text-gray-500 text-sm mb-1">{c.name} · {modeLabel}</p>
              {!c.isOnline && <p className="text-gray-400 text-xs mb-6">模拟流程，不会有咨询师联系</p>}
              {c.isOnline && <p className="text-gray-400 text-xs mb-6">未发出请求，未连接真人</p>}
              <button
                onClick={() => { setCounselingDone(false); setCounselingCounselorId(null);goBack() }}
                className="w-full py-3 bg-alert text-white rounded-xl font-medium"
              >
                完成
              </button>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
