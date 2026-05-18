import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ShopProduct, CartItem } from '@/types'
import { shopProducts as shopProductsData } from '@/mock/shop'

interface ShopContextValue {
  shopProducts: ShopProduct[]
  shopCategory: string
  setShopCategory: (v: string) => void
  cartItems: CartItem[]
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>
  shopSearchQuery: string
  setShopSearchQuery: (v: string) => void
  shopVoiceActive: 'idle' | 'listening' | 'done'
  setShopVoiceActive: (v: 'idle' | 'listening' | 'done') => void
  shopARProductId: string | null
  setShopARProductId: (v: string | null) => void
  shopARStage: 'init' | 'scanning' | 'fitting'
  setShopARStage: (v: 'init' | 'scanning' | 'fitting') => void
  shopARMaterial: 'silk' | 'hemp' | 'lace'
  setShopARMaterial: (v: 'silk' | 'hemp' | 'lace') => void
  shopARReflect: number
  setShopARReflect: (v: number) => void
  shopSceneOpen: boolean
  setShopSceneOpen: (v: boolean) => void
  shopSceneGender: 'male' | 'female'
  setShopSceneGender: (v: 'male' | 'female') => void
  shopSceneAge: string
  setShopSceneAge: (v: string) => void
  shopSceneDone: boolean
  setShopSceneDone: (v: boolean) => void
  shopCheckoutOpen: boolean
  setShopCheckoutOpen: (v: boolean) => void
  shopOrderDone: boolean
  setShopOrderDone: (v: boolean) => void
  cartTotal: number
  filteredProducts: ShopProduct[]
  handleAddToCart: (productId: string) => void
  handleShopVoiceSearch: () => void
  handleShopARStart: (productId: string) => void
  handleShopARScan: () => void
  getSceneProducts: () => ShopProduct[]
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const shopProducts = shopProductsData
  const [shopCategory, setShopCategory] = useState('全部')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [shopSearchQuery, setShopSearchQuery] = useState('')
  const [shopVoiceActive, setShopVoiceActive] = useState<'idle' | 'listening' | 'done'>('idle')
  const [shopARProductId, setShopARProductId] = useState<string | null>(null)
  const [shopARStage, setShopARStage] = useState<'init' | 'scanning' | 'fitting'>('init')
  const [shopARMaterial, setShopARMaterial] = useState<'silk' | 'hemp' | 'lace'>('silk')
  const [shopARReflect, setShopARReflect] = useState(60)
  const [shopSceneOpen, setShopSceneOpen] = useState(false)
  const [shopSceneGender, setShopSceneGender] = useState<'male' | 'female'>('male')
  const [shopSceneAge, setShopSceneAge] = useState('')
  const [shopSceneDone, setShopSceneDone] = useState(false)
  const [shopCheckoutOpen, setShopCheckoutOpen] = useState(false)
  const [shopOrderDone, setShopOrderDone] = useState(false)

  const cartTotal = cartItems.reduce((sum, item) => {
    const product = shopProducts.find(p => p.id === item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  const filteredProducts = (() => {
    let list = shopCategory === '全部' ? shopProducts : shopProducts.filter(p => p.category === shopCategory)
    if (shopSearchQuery) list = list.filter(p => p.name.includes(shopSearchQuery))
    if (shopVoiceActive === 'done') list = shopProducts.filter(p => p.isEmergency)
    return list
  })()

  const handleAddToCart = (productId: string) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === productId)
      if (existing) {
        return prev.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { productId, quantity: 1 }]
    })
  }

  const handleShopVoiceSearch = () => {
    setShopVoiceActive('listening')
    setShopSearchQuery('')
    setTimeout(() => {
      setShopVoiceActive('done')
      setShopCategory('应急物资')
    }, 2000)
  }

  const handleShopARStart = (productId: string) => {
    setShopARProductId(productId)
    setShopARStage('init')
    setShopARMaterial('silk')
    setShopARReflect(60)
  }

  const handleShopARScan = () => {
    setShopARStage('scanning')
    setTimeout(() => setShopARStage('fitting'), 2200)
  }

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
      shopCategory, setShopCategory,
      cartItems, setCartItems,
      shopSearchQuery, setShopSearchQuery,
      shopVoiceActive, setShopVoiceActive,
      shopARProductId, setShopARProductId,
      shopARStage, setShopARStage,
      shopARMaterial, setShopARMaterial,
      shopARReflect, setShopARReflect,
      shopSceneOpen, setShopSceneOpen,
      shopSceneGender, setShopSceneGender,
      shopSceneAge, setShopSceneAge,
      shopSceneDone, setShopSceneDone,
      shopCheckoutOpen, setShopCheckoutOpen,
      shopOrderDone, setShopOrderDone,
      cartTotal, filteredProducts,
      handleAddToCart, handleShopVoiceSearch,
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
