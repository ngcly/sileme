import {useSession} from '@/services/session'
import { useProfile } from '@/contexts/profile'
import { visible } from '@/components/ContentMark'
import { useEffect, createContext, useContext, useState, type ReactNode } from 'react'
import type { ShopProduct, CartItem } from '@/types'
import { shopProducts as shopProductsData } from '@/mock/shop'

interface ShopContextValue {
  shopProducts: ShopProduct[]
  cartItems: CartItem[]
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>
  shopARProductId: string | null
  setShopARProductId: (v: string | null) => void
  shopARStage: 'init' | 'scanning' | 'fitting'
  setShopARStage: (v: 'init' | 'scanning' | 'fitting') => void
  shopARMaterial: 'silk' | 'hemp' | 'lace'
  setShopARMaterial: (v: 'silk' | 'hemp' | 'lace') => void
  shopARReflect: number
  setShopARReflect: (v: number) => void

  shopSceneGender: 'male' | 'female'
  setShopSceneGender: (v: 'male' | 'female') => void
  shopSceneAge: string
  setShopSceneAge: (v: string) => void
  shopSceneDone: boolean
  setShopSceneDone: (v: boolean) => void

  cartTotal: number
  handleAddToCart: (productId: string,spec?:string) => void
  handleShopARStart: (productId: string) => void
  handleShopARScan: () => void
  getSceneProducts: () => ShopProduct[]
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const {seriousMode}=useProfile()
  const shopProducts = shopProductsData.filter(p=>visible(p.kind,seriousMode))
  const [stored, setCartItems] = useSession<CartItem[]>('cart',[])
  const cartItems=Array.isArray(stored)?stored.filter(i=>i&&Number.isSafeInteger(i.quantity)&&i.quantity>0&&shopProducts.some(p=>p.id===i.productId&&p.kind==='demo')):[]
  const [shopARProductId, setShopARProductId] = useState<string | null>(null)
  const [shopARStage, setShopARStage] = useState<'init' | 'scanning' | 'fitting'>('init')
  const [shopARMaterial, setShopARMaterial] = useState<'silk' | 'hemp' | 'lace'>('silk')
  const [shopARReflect, setShopARReflect] = useState(60)

  const [shopSceneGender, setShopSceneGender] = useState<'male' | 'female'>('male')
  const [shopSceneAge, setShopSceneAge] = useState('')
  const [shopSceneDone, setShopSceneDone] = useState(false)

  const cartTotal = cartItems.reduce((sum, item) => {
    const product = shopProducts.find(p => p.id === item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  const handleAddToCart = (productId: string,spec='标准款') => {
    if (!shopProducts.some(p=>p.id===productId && p.kind==='demo')) return
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === productId && i.spec===spec)
      if (existing) {
        return prev.map(i => i.productId === productId && i.spec===spec ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { productId,spec, quantity: 1 }]
    })
  }

  const handleShopARStart = (productId: string) => {
    setShopARProductId(productId)
    setShopARStage('init')
    setShopARMaterial('silk')
    setShopARReflect(60)
  }

  const handleShopARScan = () => setShopARStage('scanning')
  useEffect(()=>{
    if(shopARStage!=='scanning')return
    const timer=setTimeout(()=>setShopARStage('fitting'),2200)
    return ()=>clearTimeout(timer)
  },[shopARStage,shopARProductId])

  const getSceneProducts = () => {
    const age = parseInt(shopSceneAge) || 0
    if (age >= 70) {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '4') : shopProducts.find(p => p.id === '5')
      return [garment, shopProducts.find(p => p.id === '1'), shopProducts.find(p => p.id === '8'), shopProducts.find(p => p.id === '12')].filter(Boolean) as ShopProduct[]
    } else if (age >= 40) {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '6') : shopProducts.find(p => p.id === '7')
      return [garment, shopProducts.find(p => p.id === '3'), shopProducts.find(p => p.id === '9')].filter(Boolean) as ShopProduct[]
    } else {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '6') : shopProducts.find(p => p.id === '7')
      return [garment, shopProducts.find(p => p.id === '10'), shopProducts.find(p => p.id === '13')].filter(Boolean) as ShopProduct[]
    }
  }

  return (
    <ShopContext.Provider value={{
      shopProducts,
      cartItems, setCartItems,
      shopARProductId, setShopARProductId,
      shopARStage, setShopARStage,
      shopARMaterial, setShopARMaterial,
      shopARReflect, setShopARReflect,

      shopSceneGender, setShopSceneGender,
      shopSceneAge, setShopSceneAge,
      shopSceneDone, setShopSceneDone,

      cartTotal,
      handleAddToCart,
      handleShopARStart, handleShopARScan,
      getSceneProducts,
    }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within ShopProvider')
  return ctx
}
