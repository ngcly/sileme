export type PortraitMotionPreset = 'gentle' | 'warm-glow' | 'still'

export interface LivingPortraitAsset {
  memorialId: string
  imageUrl: string
  tablet?: boolean
  tone?: 'mono' | 'color' | 'sepia'
  motionPreset: PortraitMotionPreset
  createdAt: string
}

export interface PortraitGenerationStage {
  index: number
  label: string
}

export const PORTRAIT_GENERATION_STAGES: readonly string[] = [
  '正在读取照片…',
  '正在制作纪念像…',
]

const STORAGE_KEY = 'sileme:living-portraits'
const MAX_DIMENSION = 640

function readFileAsCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('无法读取所选图片'))
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : ''
      if (!rawUrl) {
        reject(new Error('图片内容为空'))
        return
      }
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(rawUrl)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.86))
        } catch {
          resolve(rawUrl)
        }
      }
      img.onerror = () => reject(new Error('图片格式不支持'))
      img.src = rawUrl
    }
    reader.readAsDataURL(file)
  })
}

// Note: Service seam for 2.5D living memorial portraits (client-side preview today;
// swap generateLivingPortrait() to call a backend LivePortrait / depth-map API later).
// See .agents/notes/implemented/product/2026-12-29-living-25d-memorial-portrait.md
export const portraitService = {
  loadSavedPortraits(): Record<string, LivingPortraitAsset> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return {}
      return JSON.parse(raw) as Record<string, LivingPortraitAsset>
    } catch {
      return {}
    }
  },

  savePortrait(asset: LivingPortraitAsset): boolean {
    try {
      const existing = portraitService.loadSavedPortraits()
      existing[asset.memorialId] = asset
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
      return true
    } catch {
      return false
    }
  },

  reply(turn: number) {
    const replies = ['照顾好自己，按时吃饭。', '天冷了，多添件衣裳。', '有空就来坐坐，说说家里的事。']
    return replies[turn % replies.length]
  },

  async generateLivingPortrait(
    memorialId: string,
    file: File,
    motionPreset: PortraitMotionPreset,
    onStage?: (stage: PortraitGenerationStage) => void,
  ): Promise<LivingPortraitAsset> {
    const imageUrl = await readFileAsCompressedDataUrl(file)

    for (let i = 0; i < PORTRAIT_GENERATION_STAGES.length; i++) {
      onStage?.({ index: i, label: PORTRAIT_GENERATION_STAGES[i] })
      await new Promise((r) => setTimeout(r, 550))
    }

    const asset: LivingPortraitAsset = {
      memorialId,
      imageUrl,
      motionPreset,
      createdAt: new Date().toISOString(),
    }
    return asset
  },
}
