import { day, hour, makeEvent } from '@/lib/hall'

export const hallMemories = {
  '1': {
    portrait: '/hall/portrait.webp',
    life: [
      ['1950', '在济南长大，书桌靠着窗户。父亲给他的第一支毛笔，他收了许多年。'],
      ['1974', '第一次站上讲台。他喜欢带孩子们去河边，看柳树抽芽，认下春天的第一片叶子。'],
      ['2010', '退休那年，他领着小孙子去钓鱼。鱼篓空空，两人倒是讲了一路的故事。'],
      ['2024', '最后一个秋天，窗台上还晾着他给家里写的春联。'],
    ],
    album: [
      ['school', '一方讲台', '他总说，孩子们提的问题，比课本有意思。'],
      ['lake', '柳树下的老位子', '每个周六清早，他都会带上那只装着热茶的旧水壶。'],
    ],
    keepsake: ['teapot', '爸爸的紫砂壶', '壶把上那一道发亮的痕迹，是爸爸几十年握出来的。每回去钓鱼，他都先坐下来，慢慢喝完一壶茶。'],
  },
  '2': {
    portrait: '',
    life: [
      ['1955', '在一座有桂花树的小院长大，春天跟外婆学着扦插月季。'],
      ['1986', '搬进新家，在窗前摆上第一盆花。她最爱招呼邻居来家里吃饭。'],
      ['2018', '把拿手菜写成一本小册子，每一页都留了地方让孩子们记下自己的做法。'],
      ['2025', '冬天的清晨，她安静地离开了。窗边的月季已经冒出了新芽。'],
    ],
    album: [
      ['roses', '窗台上的月季', '每年春天，她总要剪几枝送给我们，教我们怎样养在水里。'],
      ['envelope', '妈妈的家书', '她总在信的末尾加一句，天气凉了，要记着添衣。'],
    ],
    keepsake: ['roses', '妈妈的月季', '枝条是从老家的院子里剪来的。她搬过三次家，这盆花一直跟着她。'],
  },
}

export function initialHallEvents(id: string, now: number) {
  if (id === '1') return [
    makeEvent(id, 'lin', '小林', { kind: 'incense' }, now - 6 * 60_000, '1-incense'),
    makeEvent(id, 'min', '小敏', { kind: 'candles' }, now - hour / 2, '1-candles'),
    makeEvent(id, 'min', '小敏', { kind: 'letter', visibility: 'family', message: '爸，今天路过学校，听见下课铃响，忽然很想您。' }, now - day, '1-letter'),
    makeEvent(id, 'wang', '老王', { kind: 'flowers', flower: 'chrysanthemum', message: '老张，等开春了，还去那棵柳树下。' }, now - 9 * day, '1-flowers'),
  ]
  if (id === '2') return [
    makeEvent(id, 'yan', '小燕', { kind: 'flowers', flower: 'lily', message: '妈妈，阳台上的月季又开花了。' }, now - 2 * hour, '2-flowers'),
    makeEvent(id, 'yan', '小燕', { kind: 'candles' }, now - 3 * hour, '2-candles'),
  ]
  return []
}
