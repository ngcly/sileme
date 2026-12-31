import type { Flower, HallEvent, Ritual } from '@/lib/hall'

export const flowerNames: Record<Flower, string> = { chrysanthemum: '白菊', yellow: '黄菊', lily: '百合' }
export const ritualLabels: Record<Ritual, string> = {
  incense: '上香', flowers: '献花', candles: '点烛', lamp: '点长明灯',
  tea: '敬茶', wine: '敬酒', fruit: '供果', kowtow: '叩首', kneel: '跪拜', triple: '三叩首', silence: '默哀',
}
export const playback: Record<Ritual, number> = {
  incense: 3500, flowers: 3100, candles: 2600, lamp: 2600,
  tea: 2300, wine: 2300, fruit: 2300, kowtow: 4400, kneel: 3800, triple: 8800, silence: 0,
}

export const panels = {
  menu: '灵堂', share: '分享灵堂', people: '切换灵堂', portrait: '纪念像', life: '生平册', album: '影集',
  story: '记一件开心事', keepsake: '旧物与故事', archive: '祭拜记录', letters: '留言簿', write: '写一封信', flowers: '献花',
  tags: '花签', incense: '香火', more: '祭拜与供奉', clear: '整理供桌', preview: '时光预览',
}
export type Panel = keyof typeof panels
export type Playing = { kind: Ritual; label: string; reduced: boolean; eventId: string }

export function describe(event: HallEvent) {
  switch (event.kind) {
    case 'flowers': return '献上了' + flowerNames[event.flower]
    case 'letter': return '留下了一封信'
    case 'incense': return '敬上了三支香'
    case 'candles': return '点亮了一对白烛'
    case 'lamp': return '点亮了长明灯'
    case 'tea': return '敬了一杯茶'
    case 'wine': return '敬了一杯酒'
    case 'fruit': return '献上了鲜果'
    case 'kneel': return '跪拜致意'
    case 'kowtow': return '行了一次叩首礼'
    case 'triple': return '行了三叩首礼'
    case 'silence': return '静静默哀'
    case 'clear': return '整理了供桌'
  }
}
