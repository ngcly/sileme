import { useNavigation } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'

export default function PolicyPage() {
  const { setCurrentPage } = useNavigation()
const policies = [
      { title: '殡葬管理条例（2012修订版）', summary: '明确火化区范围、骨灰处理方式及殡仪机构资质要求，禁止乱建坟墓。', tag: '国家法规', year: '2012' },
      { title: '节地生态安葬奖补政策', summary: '各省市对海葬、树葬、草坪葬等生态葬式给予500-5000元不等补贴，鼓励节约土地资源。', tag: '惠民政策', year: '2016' },
      { title: '民政部殡葬服务价格改革通知', summary: '推进殡仪馆基本服务政府定价，公墓价格备案制，打击价格垄断。', tag: '价格监管', year: '2020' },
      { title: '数字遗产继承暂行办法（征求意见稿）', summary: '明确社交账号、数字资产、虚拟财产的继承权归属，平台须在60日内配合移交。', tag: '数字权益', year: '2024' },
      { title: '器官捐献与移植条例', summary: '规范器官捐献登记、摘取、移植全流程，保障捐献者及家属权益。', tag: '器官捐献', year: '2023' },
    ]
    return (
      <div className="bg-surface min-h-screen pb-20">
        <PageHeader
          title="政策解读"
          subtitle="殡葬相关法规与惠民政策"
          variant="gradient"
          onBack={() => setCurrentPage('encyclopedia')}
        />
        <div className="p-5 space-y-3">
          {policies.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 bg-brand/10 text-brand rounded-full">{p.tag}</span>
                <span className="text-xs text-gray-400">{p.year}年</span>
              </div>
              <h3 className="text-sm font-medium text-gray-800 mb-1">{p.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{p.summary}</p>
            </div>
          ))}
          <div className="bg-accent/10 rounded-2xl p-4 border border-accent/30">
            <p className="text-xs text-accent-deep">💡 以上为参考信息，具体执行请以当地民政部门公告为准。</p>
          </div>
        </div>
      </div>
    )
}
