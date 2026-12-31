import { pilot } from '@/services/care'
import { LanLink } from '@/components/LanLink'
import { useNavigation,useSoul } from '@/contexts'
import { Header,CopyText } from '@/components/World'
import { Section,Entry } from '@/components/Print'
import { NetworkNews } from '@/components/LanLink'
import { Mark } from '@/components/ContentMark'
export default function FamilyLobbyPage(){
  const {openRoom,setCurrentPage,leaf,showLeaf}=useNavigation()
  const {memorials,selectedMemorialId,setSelectedMemorialId}=useSoul()
  const invite=new URL('/',location.origin)
  invite.searchParams.set('room','family')
  invite.searchParams.set('memorial',selectedMemorialId)
  invite.searchParams.set('mode','serious')
  if(!leaf)return <main className="world"><Header title="家庭追思会"/>
    <Section title="本次追思"/>
    <div className="pick">{memorials.map(p=><button key={p.id} aria-pressed={p.id===selectedMemorialId} onClick={()=>setSelectedMemorialId(p.id)}>{p.name}</button>)}</div>
    <Entry art="shrine" title="主持追思会" desc="共建馆或独立示例场" onOpen={()=>showLeaf('host')}/>
    <Entry art="chairs" title="受邀观看" desc="查看已加入场次与邀请说明" onOpen={()=>showLeaf('guest')}/>
    <Entry art="plug" title="设备与网络自检" page="checkup"/>
    <Entry art="flowers" title="静态追思会" desc="本机演示 · 无音视频" onOpen={()=>showLeaf('sample')}/>
  </main>
  if(leaf==='guest')return <main className="world"><Header title="受邀观看"/>
    <p>请在已配对的设备上打开主持人发来的专属邀请。没有邀请时，可先体验静态追思会。</p>
    <NetworkNews quiet/><button className="light" onClick={()=>showLeaf('sample')}>静态追思会</button>
  </main>
  if(leaf==='host')return <main className="world"><Header title="主持追思会"/>
    <p>局域网直播使用真实相机和麦克风，仅向受邀设备开放。</p>
    {pilot&&<button className="solid" onClick={()=>setCurrentPage('memorial')}>选择共建馆并申请开播</button>}
    <h2>独立示例 · {memorials.find(m=>m.id===selectedMemorialId)?.name}</h2>
    <LanLink kind="family" title="开家庭直播 · 独立示例场" family={selectedMemorialId}/>
  </main>
  return <main className="world"><Header title="静态追思会"/>
    <Mark kind="demo" note="单机演示 · 无音视频"/>
    <h2>一起坐坐，聊聊从前</h2>
    <p>选择一个示例家庭。进入后，只有这间房的致意和留言会出现在画面下方。</p>
    <div className="rows">{memorials.map(m=><button key={m.id} aria-pressed={m.id===selectedMemorialId} onClick={()=>setSelectedMemorialId(m.id)}>{m.name}{m.id===selectedMemorialId?' · 已选':''}</button>)}</div>
    <button className="solid" onClick={()=>openRoom('family')}>进入家庭候场</button>
    <button className="light" onClick={()=>setCurrentPage(pilot?'memorial':'theater')}>去回忆小屋</button>
    <details><summary>预览家庭邀请</summary><CopyText text={'【模拟示例】只能打开本机示例家庭，未建立成员权限。'+invite.href}/></details>
  </main>
}
