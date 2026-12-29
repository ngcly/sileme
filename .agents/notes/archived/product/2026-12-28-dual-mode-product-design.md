> Superseded by `.agents/notes/proposed/product/2026-12-28-unified-ia-and-release-roadmap.md` and `.agents/notes/implemented/product/2026-12-28-serious-mode-and-unified-skeleton.md`. Frozen and immutable.

# Dual-Mode Product Design v2.0 (吃瓜模式 vs. 办事模式)

> Status: **Proposed** (migrated from raw product discussion previously stored in `sileme-app/README.md`; not yet implemented in code).

## Problem

The current application suffers from tone fragmentation ("人格分裂"): pages like `PickupCustomPage` and `GroupCremationPage` lean heavily into dark humor and satire, while pages like `LifeStationPage`, `CounselPage`, and `FuneralServicePage` present earnest real-world services and crisis hotlines side by side. Users cannot immediately tell which entries are satirical entertainment and which are practical utilities, and the prominent home long-press CTA routes straight to the satirical `PickupCustomPage`, creating a jarring experience for someone facing a real bereavement.

## Proposal

Position 「死了么」 as a **"虚实结合" (hybrid satirical + practical)** platform controlled by a **global dual-mode switch**, replacing the buried `griefMode` toggle in `ProfileContext`:

### 1. Global Mode State (`AppMode = 'fun' | 'serious'`)
- **吃瓜模式 (`fun`, default)**: Entertainment-first for viral engagement and casual browsing. Satirical copy, playful animations, vibrant palette (黛青 `#2E4E7E` + 赭石红 `#9C2B2B` + 金色 `#C9A962`), long-press CTA routes to satirical `PickupCustomPage`.
- **办事模式 (`serious`)**: Utility-first for real bereavement planning. Restrained, warm, professional copy, calm palette (墨绿 `#2D5A4B` + 暖灰 + 白), pure-entertainment features hidden, long-press CTA routes to real emergency contacts / one-tap call / nearby funeral homes.
- **Switch placement**: Prominent toggle bar at the top of `HomePage` (persisted in `localStorage`) plus secondary toggle in Profile settings. Switching takes effect immediately with no confirmation modal.

### 2. Navigation & Home Restructure
- **Bottom Nav**: Unify labels neutrally (`首页 / 广场 / 商城 / 我的`) across both modes; vary only icon micro-interactions and bar tint by mode. Keep existing `HIDE_BOTTOM_NAV_PAGES` rules.
- **Home (`fun`)**: Rotating satirical slogan -> Mode toggle -> Playful "今日阴间速报" card -> Long-press "一键收尸" -> 2×3 entertainment grid (灵魂匹配, 拼单火化, 云上灵堂, 轮回模拟, 阴德种树, 生命倒计时) -> compact single-row "正经事" bar -> collapsible life checklist.
- **Home (`serious`)**: Earnest slogan -> Mode toggle -> Long-press "紧急呼叫" -> 2×2 enlarged utility grid (临终规划, 服务预约, 周边服务, 丧葬百科) -> Health monitoring & emergency contact card -> expanded life checklist with progress bar.

### 3. Tab & Page Matrix Summary
- **Soul Tab (`广场`)**: `fun` exposes all games/social features; `serious` hides pure-entertainment pages (`soul-match`, `reincarnation`, `life-countdown`, `life-script`), disables danmaku on `vigil`/`memorial`/`theater`, and tones down AR/tree copy.
- **Shop Tab (`商城`)**: `fun` showcases satirical goods (纸扎奢侈品, 拼多多风拼单火化); `serious` prioritizes real funeral packages/supplies and hides purely satirical products.
- **Profile Tab (`我的`)**: Same underlying tools with mode-aware copy (`阴德积分` vs. `生命积分`, playful vs. respectful empty states).
- **Safety invariant**: Real crisis hotlines in `LifeStationPage` must never be removed in either mode.

### 4. Technical Sketch
- Replace `griefMode: boolean` in `sileme-app/src/contexts/profile.tsx` with `appMode: 'fun' | 'serious'` + `setAppMode` + `toggleAppMode`, persisted to `localStorage`.
- Centralize dual-mode copy in `sileme-app/src/lib/copy.ts` rather than adding a full i18n framework.

## Alternatives considered

1. **Go 100% pure satirical simulator (drop serious services & crisis hotlines)**
   - *Strongest case for it*: Maximum tonal consistency, simpler UX, zero risk of mixing serious grief support with comedy.
   - *Why rejected*: The product goal is "entertainment for acquisition, practical tools as real value fallback"; dropping practical capabilities eliminates real-world utility for users who actually need end-of-life planning.
2. **Keep single mode and show an action sheet ("真的需要帮助 / 提前彩排一下") after long-pressing the emergency button**
   - *Strongest case for it*: Minimal code change localized to the home emergency CTA.
   - *Why rejected*: Only fixes one button while leaving the rest of the home screen, shop, plaza, and empty states tonally inconsistent. A global instant toggle sets clear expectations across the entire app.

## Consequences

- **Benefits**: Resolves tone conflict cleanly; preserves viral entertainment hook while providing a respectful, distraction-free experience for real needs; gives AI sessions a single unambiguous product specification.
- **Trade-offs**: Most pages and copy strings need mode-aware branching (`fun` vs. `serious`); increases QA surface area (both modes must be verified in smoke tests once implemented).
