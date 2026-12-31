import { useState, useEffect } from 'react'
import {readLocal,saveLocal} from '@/services/local'

// Separate demonstration data from credentials and shared records.
export function useSession<T>(key:string,initial:T,session=true){
  const [value,update]=useState<T>(()=>readLocal('demo:'+key,initial,session))
  const [failed,setFailed]=useState(false)
  useEffect(()=>{setFailed(!saveLocal('demo:'+key,value,session))},[key,value,session])
  return [value,update,failed] as const
}

export function resetExamples(){
  try{
    for(const key of Object.keys(sessionStorage)){
      if(key.startsWith('sileme:demo:')||key.startsWith('sileme:demo-plan:v1:'))sessionStorage.removeItem(key)
    }
    return true
  }catch{return false}
}
