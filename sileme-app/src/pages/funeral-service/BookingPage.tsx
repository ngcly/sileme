import { useNavigation } from '@/contexts'
import { Header } from '@/components/World'
import { BookingSheet } from '@/pages/funeral-service/BookingSheet'
import { PACKAGES, SERVICES } from '@/pages/funeral-service/data'
export default function BookingPage(){
  const {item,goBack,openItem}=useNavigation()
  const packageId=PACKAGES.find(p=>p.id===item)?.id??null
  const serviceId=SERVICES.find(p=>p.id===item)?.id??null
  if(!packageId&&!serviceId)return <main className="world"><Header title="模拟预约"/>请先选择项目。</main>
  return <BookingSheet target={{packageId,serviceId}} onClose={goBack} onViewOrder={id=>openItem('tracking',id)}/>
}
