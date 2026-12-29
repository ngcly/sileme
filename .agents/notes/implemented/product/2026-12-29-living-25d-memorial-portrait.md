# 2.5D Living Memorial Portrait Stage in Cloud Hall

## Problem

In `sileme-app/src/pages/theater/TheaterPage.tsx`, the memorial portrait slot rendered mock emoji avatars (`👴`, `👵`) inside an uncentered portrait box, leaving a tiny emoji in the top-left corner of an empty dark rectangle, while memorial barrages flew across the deceased's name and dates. Users also asked to bring uploaded family photos to life as an interactive 3D-like digital human rather than a flat static image.

## Decision

1. **Adopt a 2.5D Living Portrait Stage (`sileme-app/src/pages/theater/LivingPortraitStage.tsx`)**:
   - Render a dignified Neo-Chinese gilded silhouette (`DefaultPortraitArtwork`) before a real photo is uploaded, eliminating broken emoji placeholders.
   - Support real single-photo upload with mandatory family-authorization confirmation, motion preset selection (`gentle` breathing micro-motion, `warm-glow` candle aura, `still` 2.5D frame), interactive pointer depth tilt (`perspective` + layered parallax + dynamic candlelight specular sheen), offering reaction pulses, and explicit AI memorial disclosure (`2.5D 活体像`).
2. **Isolate Generation & Persistence Behind a Service Seam (`sileme-app/src/services/portraitService.ts`)**:
   - Compress uploaded photos client-side (`<= 640px` JPEG data URL) and persist per-memorial assets in `localStorage` (`sileme:living-portraits`).
   - Keep `generateLivingPortrait()` asynchronous with staged progress callbacks so a future backend LivePortrait / depth-map / 3DGS API can replace the client preview without rewriting `TheaterPage` or `LivingPortraitStage`.
3. **Build a Full Neo-Chinese Ritual Hall Stage & Offering Feedback (`sileme-app/src/pages/theater/ShrineAltar.tsx`, `sileme-app/src/components/MemorialOfferings.tsx`, `sileme-app/src/pages/theater/ritualAudio.ts`)**:
   - Compose the shrine into three architectural layers: top plaque (`永怀追思`) + corner fretwork + confined barrage lane, center 2.5D portrait flanked by dynamic vector candles, and a bottom altar table (`供案`) holding persistent chrysanthemums, a ceramic incense censer with rising smoke, and a glowing lotus lamp.
   - Replace flat offering emojis with unified neo-Chinese vector ritual icons; wire each offering (`上香`, `献花`, `点灯`, `跪拜`, `磕头`) to distinct stage animations (incense insertion + smoke, falling petals, candlelight ripple, first-person reverent bow/kowtow), optional muted-by-default Web Audio harmonic chimes, haptic pulse, and immediate prepend into the live `祭拜动态` feed.

## Alternatives considered

1. **Client-side or single-photo 3D mesh / Ready Player Me / Three.js avatar reconstruction**
   - *Strongest case for it*: Produces a true rotatable 3D mesh with full camera orbit.
   - *Why rejected*: Single-photo 3D head reconstruction frequently triggers the uncanny valley or fails to resemble elderly relatives, adds heavy WebGL bundle/memory overhead for WeChat Mini Program migration, and looks cartoon-like in solemn memorial scenes.
2. **Immediate server-side LivePortrait / 3D Gaussian Splatting GPU inference**
   - *Strongest case for it*: Produces realistic head-turn, blink, and lip-sync videos directly from a single portrait.
   - *Why rejected*: The frontend currently runs as a static Cloudflare Workers SPA without a backend API, object storage, or GPU inference budget; introducing `portraitService.ts` first delivers an immediate, authentic 2.5D experience and keeps the upgrade path drop-in ready.

## Consequences

- **Benefits**: Fixes the broken portrait frame and barrage overlap immediately, runs smoothly with zero extra npm dependencies or WebGL overhead (compatible with future Mini Program webview/native ports), preserves real photo likeness without uncanny artifacts, and enforces family-authorization consent.
- **Trade-offs**: True head-turn, blink, and voice-driven lip-sync require connecting `portraitService.generateLivingPortrait()` to a server-side LivePortrait / depth-map pipeline in a later backend milestone.
