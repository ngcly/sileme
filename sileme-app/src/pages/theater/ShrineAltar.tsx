import type { CSSProperties } from 'react'
import type { Memorial } from '@/types'
import { isBow, isGift, type HallScene, type Offering } from '@/lib/hall'
import type { Panel, Playing } from '@/pages/theater/data'
import Smoke from '@/pages/theater/Smoke'
import Bow from '@/pages/theater/Bow'

interface Props {
  person: Memorial
  photo: string
  tone: string
  scene: HallScene
  playing: Playing | null
  open: (panel: Panel) => void
  light: () => void
  onBrokenPhoto: () => void
}

function Candle({ side, candle, fresh }: { side: string; candle?: Offering; fresh: boolean }) {
  const height = (1 - (candle?.progress ?? 0) * .31) * 100 + '%'
  return <span className={'hall-wax ' + side + (fresh ? ' lit-now' : '')} aria-hidden>
    <span style={{ height }}>
      <img src="/hall/candle.webp" alt="" />
      {candle && <i className="hall-flame" />}
    </span>
  </span>
}

function Censer({ scene, inserting }: { scene: HallScene; inserting: boolean }) {
  const height = 78 - (scene.incense[0]?.progress ?? 0) * 66
  return <div className="hall-censer" aria-hidden>
    <img src="/hall/censer.webp" alt="" />
    {scene.ash.map(({ event, progress }, i) =>
      <i className="hall-ash" key={event.id} style={{ left: (33 + i * 30) + '%', opacity: 1 - progress }} />)}
    {scene.incense.map(({ event, progress }, i) =>
      <div key={event.id} className={'hall-bundle' + (i === 0 && inserting ? ' inserting' : '')}
        style={{
          left: [50, 33, 67, 41, 59, 26, 74][i] + '%', bottom: (76 + (i % 2) * 3) + '%',
          height: (78 - progress * 66) + '%', zIndex: 7 - i,
          rotate: [0, -5, 5, -2, 2, -9, 9][i] + 'deg',
        }}>
        {[-1, 0, 1].map(n => <i key={n} style={{ '--rest': 50 + n * 34 + '%', height: n === 0 ? '100%' : '92%' } as CSSProperties} />)}
        {i === 0 && inserting && <img alt="" className="hall-incense-hand" src="/hall/hold.webp" />}
      </div>)}
    {!!scene.incense.length && <Smoke height={height + 74} density={Math.min(6, scene.incense.length + 2)} />}
  </div>
}

function Flowers({ gifts, placing }: { gifts: Offering[]; placing: boolean }) {
  return <>{gifts.map(({ event, progress }, i) => {
    if (event.kind !== 'flowers') return null
    const faded = Math.max(0, progress * 2 - 1)
    const style = {
      '--wilt': 8 * faded + 'deg',
      filter: 'saturate(' + (1 - faded * .72) + ') sepia(' + .4 * faded + ') brightness(' + (1 - .25 * faded) + ')',
      opacity: Math.min(1, (1 - progress) * 12),
    } as CSSProperties
    const basket = i > 1
    return <span key={event.id} aria-hidden
      className={'hall-bouquet pos-' + i + (basket ? ' basket' : '') + (i === 0 && placing ? ' placing' : '')}>
      <img style={style} alt="" src={'/hall/' + (basket ? 'basket' : event.flower) + '.webp'} />
      {i === 0 && placing && <span className="falling-petals"><i/><i/><i/></span>}
      {i === 0 && placing && <img alt="" className="hall-flower-hand" src="/hall/release.webp" />}
    </span>
  })}</>
}

export default function ShrineAltar({ person, photo, tone, scene, playing, open, light, onBrokenPhoto }: Props) {
  const requested = playing?.reduced ? undefined : playing?.kind
  // A concurrent visitor's newer gift must never take over the local choreography.
  const action = requested && isGift(requested) &&
    scene.active[requested][0]?.event.id !== playing?.eventId ? undefined : requested
  const label = photo ? '查看' + person.name + '的纪念像' : person.name + '之灵位，上传照片'
  const view = (wide: boolean) => <div className="hall-camera" data-action={action} data-light={scene.light} data-bow={wide} aria-hidden={wide}>
    <div className="hall-wall">
      <img alt="" className={wide ? "hall-wide" : "hall-room"} src={wide ? "/hall/wide.webp" : "/hall/room.webp"} />
      <button className={'hall-portrait ' + (photo ? '' : 'is-tablet')} aria-label={label} onClick={() => open('portrait')}>
        {photo ? <>
          <img className="hall-frame" src="/hall/frame.webp" alt="" />
          <img src={photo} alt={person.name} className={'hall-photo ' + tone} onError={onBrokenPhoto} />
          <span className="hall-name">{person.name}</span>
        </> : <>
          <img className="hall-frame" src="/hall/tablet.webp" alt="" />
          <span className="hall-tablet-name">{person.name}之灵位</span>
        </>}
      </button>
      <button className="hall-garland" aria-label="查看花签" onClick={() => open('tags')} />
    </div>
    <div className="hall-table">
      <Candle key={scene.candle?.event.id + '-left'} side="left" candle={scene.candle} fresh={action === 'candles'} />
      <Candle key={scene.candle?.event.id + '-right'} side="right" candle={scene.candle} fresh={action === 'candles'} />
      <button className="hall-light left" onClick={light} aria-label="点灯" />
      <button className="hall-light right" onClick={light} aria-label="点亮右侧白烛" />
      <button className="hall-book" aria-label="翻阅生平册" onClick={() => open('life')}>
        <img src="/hall/book.webp" alt="" /><span>生平</span>
      </button>
      <button className="hall-album" aria-label="翻阅影集" onClick={() => open('album')}>
        <img src="/hall/album.webp" alt="" />
      </button>
      <button className="hall-relic" aria-label="查看旧物" onClick={() => open('keepsake')}>
        <img alt="" src={person.id === '2' ? '/hall/roses-pot.webp' : '/hall/teapot.webp'} />
      </button>
      <button className="hall-mail" aria-label="打开留言簿" onClick={() => open('letters')}>
        <img alt="" src="/hall/envelope.webp" />
      </button>
      <Censer scene={scene} inserting={action === 'incense'} />
      <button className="hall-incense-target" onClick={() => open('incense')} aria-label="查看香火" />
      {scene.lamp && <img key={scene.lamp.event.id} className="hall-lamp" src="/hall/lamp.webp" alt="长明灯"
        style={{ opacity: 1 - scene.lamp.progress * .48 }} />}
      {scene.fruit && <img key={scene.fruit.event.id} className="hall-fruit" src="/hall/fruit.webp" alt="鲜果"
        style={{ filter: 'saturate(' + (1 - scene.fruit.progress * .55) + ')' }} />}
      {scene.drink && <span key={scene.drink.event.id} className={scene.drink.event.kind === 'wine' ? 'hall-drink wine' : 'hall-drink'}>
        <img src={scene.drink.event.kind === 'wine' ? '/hall/wine.webp' : '/hall/cup.webp'} alt={scene.drink.event.kind === 'tea' ? '清茶' : '酒'} />
        {scene.drink.event.kind === 'tea' && scene.drink.progress < .04 && <Smoke density={2} height={70} />}
      </span>}
      <Flowers gifts={scene.flowers} placing={action === 'flowers'} />
      {!!scene.flowers.length && <button className="hall-tag-target" aria-label="翻阅桌上花签" onClick={() => open('tags')} />}
      {scene.flowers.length > 1 && <button className="hall-tag-target second" aria-label="翻阅右侧花签" onClick={() => open('tags')} />}
      <button className="hall-drawer" aria-label="翻阅祭拜记录" onClick={() => open('archive')} />
    </div>
    {wide && isBow(action) && <Bow kind={action} />}
  </div>
  return <>{view(false)}{isBow(action) && view(true)}</>
}
