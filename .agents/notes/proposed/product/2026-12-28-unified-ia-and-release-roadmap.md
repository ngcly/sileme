# Unified 43-Page Information Architecture & Cross-Platform Roadmap

> Status: **Proposed** (replaces archived `2026-12-28-dual-mode-product-design.md`).

## Problem

`sileme` already has 43 feature pages spanning serious end-of-life planning, funeral logistics, memorial spaces, grief support, and dark-humor entertainment. Currently these pages feel like disconnected demos: no overarching life-journey spine connects them, several twin pages overlap (`nearby`/`nearby-map`, `customs`/`culture-map`, `memorial`/`memorial-online`), and there is no clear staging plan from the current Web prototype to a WeChat Mini Program (2 MB main package + review compliance) and eventually a native mobile app.

## Proposal

Unify all 43 pages—without discarding existing ideas—under **4 life-journey pillars**, **3 progressive disclosure tiers**, a **Settings-controlled Serious Mode (`正经版`)**, and a **3-stage cross-platform rollout**.

### 1. Product Positioning
- **Default experience**: Practical tools wrapped in warm, witty dark humor (lowers taboo around death, drives organic sharing) while keeping underlying utilities and real crisis hotlines trustworthy.
- **Serious Mode (`正经版`)**: Opt-in toggle in Settings (`ProfilePage` / `PrivacyPage`), plus a subtle dismissible bridge banner on sensitive pages and `?mode=serious` URL support for sharing with family/elders. Turning it on hides all satirical/fictional entries, shifts visual tokens to calm low-saturation tones, and switches copy to respectful wording.

### 2. Complete 43-Page Matrix (4 Pillars × Serious Mode × Release Stage)

#### Pillar 1: Living (`living` — 活着：平安守护与轻娱乐)
| Route | Page | Serious Mode | Release Stage | Integration Role |
|---|---|---|---|---|
| `home` | `HomePage` | `adapt` | `miniapp-v1` | Daily Safe Check-in (死了么本体) + 4-pillar hub + optional fun corner |
| `device` | `DevicePage` | `keep` | `native-app` | Wearable/health telemetry & inactivity escalation |
| `notifications` | `NotificationsPage` | `keep` | `miniapp-v1` | Check-in reminders, order updates, family alerts |
| `points` | `PointsPage` | `adapt` | `miniapp-subpkg` | Unified points economy (`阴德积分` / `生命积分`) |
| `eco-game` | `EcoGamePage` | `hide` | `miniapp-subpkg` | Playful tree-planting earning memorial/service points |
| `life-countdown` | `LifeCountdownPage` | `hide` | `miniapp-v1` | Shareable countdown card & bucket-list prompts |
| `life-script` | `LifeScriptPage` | `hide` | `miniapp-subpkg` | AI second-life creative story generator |
| `reincarnation` | `ReincarnationPage` | `hide` | `miniapp-subpkg` | Shareable reincarnation simulator |

#### Pillar 2: Planning (`planning` — 安排：生前规划盒与档案)
| Route | Page | Serious Mode | Release Stage | Integration Role |
|---|---|---|---|---|
| `profile` | `ProfilePage` | `adapt` | `miniapp-v1` | Personal archive, completion ring, Serious Mode setting |
| `planning` | `PlanningPage` | `keep` | `miniapp-v1` | Central planning hub (prefills downstream service pages) |
| `checklist` | `ChecklistPage` | `keep` | `miniapp-v1` | Pre-death & 72-hour bereavement action checklist |
| `contacts` | `ContactsPage` | `keep` | `miniapp-v1` | Emergency contacts shared by Home check-in & Device alerts |
| `will` | `WillPage` | `keep` | `miniapp-v1` | Will drafts & exportable summary (non-notarized reminder) |
| `medical` | `MedicalPage` | `keep` | `miniapp-v1` | Living will / medical intervention preferences |
| `funeral` | `FuneralPage` | `keep` | `miniapp-v1` | Funeral preferences (prefills `funeral-service`) |
| `legacy` | `LegacyPage` | `keep` | `miniapp-v1` | Digital asset map (clues only, never plaintext passwords) |
| `family-tree` | `FamilyTreePage` | `keep` | `miniapp-subpkg` | Family genealogy & memorial linking |
| `privacy` | `PrivacyPage` | `keep` | `miniapp-v1` | Post-death data rules & Serious Mode toggle |

#### Pillar 3: Service & Knowledge (`service` — 办事：指南、应急与服务)
| Route | Page | Serious Mode | Release Stage | Integration Role |
|---|---|---|---|---|
| `funeral-service` | `FuneralServicePage` | `adapt` | `miniapp-subpkg` | Formal packages, single services, proxy sweeping, order tracking |
| `service` / `service-custom` | `ServiceCustomPage` | `adapt` | `miniapp-subpkg` | Custom plan builder (consolidate with `funeral-service` over time) |
| `pickup-custom` | `PickupCustomPage` | `hide` (`→ funeral-service`) | `miniapp-subpkg` | Satirical rehearsal configurator; hidden in Serious Mode |
| `shop` | `ShopPage` | `adapt` | `miniapp-subpkg` | Supplies store; hides satirical promos in Serious Mode |
| `group-cremation` | `GroupCremationPage` | `hide` (`→ shop`) | `miniapp-subpkg` | Satirical group-buy page; hidden in Serious Mode |
| `insurance` | `InsurancePage` | `hide` (`→ shop`) | `native-app` | Satirical insurance card; requires compliance before real sale |
| `orders` | `OrdersPage` | `keep` | `miniapp-subpkg` | Unified service & shop order tracking |
| `nearby` | `NearbyPage` | `keep` | `miniapp-v1` | Nearby funeral homes/cemeteries list (unify with `nearby-map`) |
| `nearby-map` | `NearbyMapPage` | `keep` | `miniapp-v1` | Map view for nearby services |
| `encyclopedia` | `EncyclopediaPage` | `keep` | `miniapp-v1` | Knowledge hub: customs, policy, life edu, experts |
| `customs` | `CustomsPage` | `keep` | `miniapp-v1` | Regional customs list (unify with `culture-map`) |
| `culture-map` | `CultureMapPage` | `keep` | `miniapp-subpkg` | Interactive regional funeral culture map |
| `policy` | `PolicyPage` | `keep` | `miniapp-v1` | Cremation subsidies & legal regulations |
| `life-edu` | `LifeEduPage` | `keep` | `miniapp-subpkg` | Life education & documentaries |
| `article` | `ArticlePage` | `keep` | `miniapp-v1` | Shared article reader |
| `expert` | `ExpertPage` | `keep` | `miniapp-subpkg` | Folk customs advisor consultation |

#### Pillar 4: Memorial & Healing (`memorial` — 纪念：灵魂世界与心理安全网)
| Route | Page | Serious Mode | Release Stage | Integration Role |
|---|---|---|---|---|
| `soul` | `SoulPage` | `adapt` | `miniapp-v1` | Memorial & soul hub; hides games/satire in Serious Mode |
| `memorial` | `MemorialPage` | `keep` | `miniapp-v1` | Personal family memorials (unify with `memorial-online` tabs) |
| `memorial-online` | `MemorialOnlinePage` | `adapt` | `miniapp-subpkg` | Public memorial discovery |
| `vigil` | `VigilPage` | `adapt` | `miniapp-subpkg` | Online vigil (calm mode without danmaku in Serious Mode) |
| `theater` | `TheaterPage` | `adapt` | `native-app` | AI life film & cloud memorial hall |
| `ar-graffiti` | `ArGraffitiPage` | `hide` (`→ soul`) | `native-app` | AR light graffiti; requires native AR & hidden in Serious Mode |
| `soul-match` | `SoulMatchPage` | `hide` (`→ soul`) | `miniapp-subpkg` | Playful soul matching; hidden in Serious Mode |
| `life-station` | `LifeStationPage` | `keep` | `miniapp-v1` | Real crisis hotlines & grief resources (never satirical) |
| `counsel` | `CounselPage` | `keep` | `miniapp-subpkg` | Grief counseling support |

### 3. Cross-Platform Rollout Roadmap
1. **Stage 1 — Web Prototype Lab (Current)**: Use `sileme-app/` (React + TS + Vite on Cloudflare Workers) to validate the 4-pillar IA, Settings Serious Mode, Daily Safe Check-in, and cross-page data flows.
2. **Stage 2 — WeChat Mini Program (`Taro 4` + React/TS)**: Reuse pure TypeScript domain types, `services/`, `copy.ts`, and `seriousMode` rules. Ship `miniapp-v1` pages in the main bundle (`< 2 MB`), avoiding uncertified payment/insurance/UGC moderation risks while leveraging shareable cards & check-in reminders for acquisition.
3. **Stage 3 — Official Mobile App (`React Native / Expo`)**: Unlock native differentiators: Face ID / biometric vault lock, on-device encryption for sensitive clues, reliable push notifications & Apple Health / activity-assisted check-in, offline PDF/encrypted export, and true ARKit/ARCore memorial features.

## Alternatives considered

1. **Delete 35 pages immediately and rebuild a 5-page minimal app**
   - *Strongest case for it*: Tiny codebase and laser-focused UX.
   - *Why rejected*: Existing pages represent explored product breadth across the full lifecycle; organizing them via `PAGE_REGISTRY` metadata (`pillar`, `seriousMode`, `releaseStage`) preserves every feature while letting Web, Serious Mode, and Mini Program V1 expose only the right subset.
2. **Place a prominent dual-mode toggle bar at the top of `HomePage` (eat-melon vs. business mode)**
   - *Strongest case for it*: Immediately teaches users that two modes exist.
   - *Why rejected*: Makes the product feel split-personality on first impression; placing Serious Mode in Settings (backed by subtle contextual banners and `?mode=serious` links) keeps a cohesive default identity while staying reachable when truly needed.

## Consequences

- **Benefits**: Every existing page has a clear architectural home, serious-mode behavior, and platform rollout stage; Mini Program compliance risks are scoped ahead of time; future cross-module links (Prefill, Points, Safe Check-in) follow one shared blueprint.
- **Trade-offs**: Twin pages (`nearby`/`nearby-map`, `customs`/`culture-map`, `memorial`/`memorial-online`) remain separate routes until incrementally merged; Mini Program and Native App shells still require their own UI adapters later.
