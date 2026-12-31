import { ConsultantChatModal } from '@/pages/funeral-service/ConsultantChatModal'
import { useNavigation } from '@/contexts'
export default function AdvisorPage(){
  const {goBack}=useNavigation()
  return <ConsultantChatModal onClose={goBack}/>
}
