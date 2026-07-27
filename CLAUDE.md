# PokerIQ — Claude Code Session Brief

> **Read this entire file before touching any code. It is the single source of truth.**

---

## What the App Is

**PokerIQ** is a poker education web app for **No Limit Texas Hold'em (6-player)**. Players range from complete beginners to intermediate. No backend, no accounts, localStorage only.

Two pillars:
- **LEARN** — 10 concept-based tracks with structured lessons, placement quizzes, and inline drills
- **PRACTICE** — decision-based scenario cards (Drill Bank, Lesson Drills), and a full hand simulator (Open Table)

Connected by a **concept tag system** — every lesson and every scenario shares tags so drilling reinforces lesson concepts.

**Core philosophy:** No player is forced to start from scratch. Every track is accessible from day one. Placement quizzes are optional tools to help players find their starting point — they do not gate any content. Players can skip lesson drills and still mark a lesson complete.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite` plugin) |
| State | Zustand (with `subscribeWithSelector` middleware) |
| Routing | React Router v7 |
| Persistence | localStorage only |
| Animations | Framer Motion (table component + page transitions only) |
| Class utils | `clsx` + `tailwind-merge` via `src/components/common/cn.ts` |
| Poker eval | `pokersolver` (hand evaluation at showdown in Open Table only) |

**Never add:** component library (no shadcn, MUI, Radix, Headless UI), chart library, markdown parser, backend, database, or auth.

---

## Project Structure

```
src/
  types/            # All TS interfaces — poker, lesson, scenario, track, progress
  data/
    tracks/         # 10 track definitions + placement quiz questions per track
    lessons/
      track-01/     # hand-rankings.ts, game-structure.ts, basic-actions.ts (all full content)
      track-02/     # positions.ts, position-advantage.ts, preflop-hand-categories.ts, opening-ranges.ts, bb-defense.ts (all full content)
      track-03/     # 8 lessons: range-thinking, pot-odds-implied, equity-realization, ev-thinking, spr, hand-reading, mdf-alpha, bluff-value-ratios (full content; files live in track-03/ and track-04/ due to historical swap)
      track-04/     # 7 lessons: responding-to-raise, 3bet-value-vs-bluff, facing-3bet, cold-calling, 4bet-5bet-dynamics, squeeze-play, limp-reraise (full content; files in track-04/ and track-03/)
      track-05/     # 9 lessons: board-texture, range-nut-advantage, position-postflop, showdown-value, cbet-strategy, check-raising, semi-bluffing, donk-probe-betting, multiway-pots (all full content)
      track-06/     # 4 lessons: what-sizing-accomplishes, pot-and-geometric-sizing, block-betting, overbetting (all full content)
      track-07/ through track-10/  # index.ts stubs only — all use makeStubLesson()
      stub-lesson.ts              # makeStubLesson() helper
    scenarios/
      seed/         # preflop.ts (26), flop.ts (21), turn.ts (13), river.ts (16) — split from old turn-river.ts
      archive/      # old seed files (preflop/flop/turn-river) — reference only, not imported
      index.ts      # merges seed + lesson drills, deduplicates
    quiz/
      questionBank.ts  # 105 conceptual questions (QuizQuestion interface) — Tracks 1-6 covered
    concept-tags.ts
  store/
    progressStore.ts   # lesson completion, skips, test-outs, drill results, concept mastery
    uiStore.ts         # drill filter state
    tableStore.ts      # Open Table game state (startHand/submitHeroAction are stubs)
  engine/            # ⚠️ Does not exist yet — Step 14
  components/
    layout/          # AppShell.tsx (5-tab nav)
    table/           # PokerTable.tsx — SVG oval table + HTML seat pods (✅ built Step 10)
    cards/           # PlayingCard.tsx — face-up/face-down card component (✅ built Step 10)
    learn/           # TrackCard, ContentRenderer, DrillSection, KeyTakeaways, LessonQuizSection, blocks/RangeGridBlock
    scenario/        # ScenarioCard (phase machine: animating→deciding→answered) + DrillAnimator
    quiz/            # PlacementQuiz
    common/          # cn.ts, FilterBar, ConceptTag
  pages/
    Onboarding.tsx
    Home.tsx
    learn/           # LearnHome, TrackPage, LessonPage, TrackQuizPage
    practice/        # PracticeHome (redirect only), DrillBank, LessonDrills, OpenTable (stub)
    Progress.tsx
  utils/             # format.ts, storage.ts, parseActionHistory.ts
```

---

## Navigation — 5 Tabs

```
Home | Learn | Drills | Open Table | Progress
 /     /learn  /drills    /table     /progress
```

- **Home** — dashboard with stats, "continue" CTA, first 3 track progress bars
- **Learn** — 10 track cards, always all unlocked, placement quiz optional per track
- **Drills** — Drill Bank (filterable scenarios) + Lesson Drills revisit at `/drills/lessons`
- **Open Table** — full hand simulator, direct entry, no intermediate screen
- **Progress** — summary stats, track progress bars, concept mastery bars, placement quiz links

**The old Practice home picker screen no longer exists.** It was eliminated. `PracticeHome.tsx` exists only as a redirect to `/drills`.

---

## Routes

```
/                          → Home
/learn                     → LearnHome (all 10 tracks)
/learn/:trackId            → TrackPage (lesson list for one track)
/learn/:trackId/quiz       → TrackQuizPage (placement quiz)
/learn/:trackId/:lessonId  → LessonPage (full lesson + drills)
/drills                    → DrillBank (filterable scenario feed)
/drills/lessons            → LessonDrills (lesson drill revisit)
/table                     → OpenTable (full hand simulator)
/progress                  → Progress
/practice/*                → redirects to /drills (legacy)
```

---

## Color Theme

### Current `@theme` values in `src/index.css`

```css
@theme {
  /* Gray → casino felt green (medium-bright, like a real poker table) */
  --color-gray-50:  #eef6f0;
  --color-gray-100: #d9e9de;
  --color-gray-200: #b3d0bb;
  --color-gray-300: #85b09a;
  --color-gray-400: #5f9178;
  --color-gray-500: #4a7a62;
  --color-gray-600: #3b6650;
  --color-gray-700: #2e5340;
  --color-gray-800: #234030;
  --color-gray-900: #1a3225;
  --color-gray-950: #132619;

  /* Yellow → casino gold */
  --color-yellow-400: #c9a84c;
  --color-yellow-500: #b8952a;
  /* (full scale defined — see index.css) */
}
```

### Color rules

- **Body background:** `bg-gray-950` → #132619 (medium-dark casino felt green)
- **Card/panel surfaces:** `bg-gray-900` → #1a3225
- **Borders:** `border-gray-800` (#234030) or `border-gray-700` (#2e5340)
- **Primary text:** `text-white` or `text-gray-100`
- **Secondary text:** `text-gray-400` or `text-gray-500`
- **Gold accent (links, active nav, badges):** `text-yellow-400` → #c9a84c
- **Primary CTA buttons:** `bg-black text-white hover:bg-gray-900` ✅ updated in LessonPage and LessonQuizSection
- **Active filter chips:** `bg-red-600 text-white` (acceptable, or update to black in a future pass)
- **Playing cards:** `color: #dc2626` for hearts/diamonds, `color: #1a1a2e` for spades/clubs
- **No yellow or amber visible anywhere in the UI**

### CSS custom properties (legacy, still used in some places)

```css
--felt-green: #1a3225;
--felt-green-mid: #234030;
--felt-green-light: #3b6650;
--felt-border: #2e5340;
--gold: #c9a84c;
--card-red: #dc2626;
--card-black: #1a1a2e;
```

---

## Locked-In Decisions

### Language
- **Never say "6-max" to the user.** Always "No Limit Texas Hold'em" or "6-player No Limit Texas Hold'em".
- App title: **PokerIQ**

### Lesson content format
- Authored as **TypeScript objects**, not Markdown or MDX. No markdown parser.
- Content block union type: `text | list | callout | table-visual | range-grid | hand-example`
- `table-visual` blocks render as a placeholder until Step 10 builds the SVG table component
- `hand-example` blocks render inline card visuals — `HandExampleBlock` type in `src/types/lesson.ts`
- Range grids use the standard **13×13 color-coded hand matrix** (raise=green, call=blue, fold=gray)
- Bold text in `body` strings uses `**word**` syntax — `ContentRenderer` converts to `<strong>` via regex

### Lesson visual states
- ✅ = lesson **completed** (player answered drills or explicitly completed)
- ⏭ = lesson **skipped** (player clicked "Skip drills and continue")
- Both count as "done" for progression. Show both icons wherever lesson status appears.

### Track access — all tracks always open
- **All 10 tracks are always accessible to all players.** No locking, no prerequisites.
- Placement quizzes are entirely optional — they help players skip ahead, not unlock content.
- If a player tests out of a track, all its lessons are marked skipped. The "Tested out" badge shows on the track card and Progress page — purely informational.
- **There is no lock icon anywhere in the UI.**

### Placement quiz
- Real questions authored for **Tracks 1 and 2 only**
- Tracks 3–10 have stub questions (`isStub: true`) — the quiz UI shows "coming soon" for these
- Pass threshold is per-track in the `Track` type (`passThreshold` field)
- Passing a quiz marks all lessons in that track as skipped

### Lesson structure philosophy
- Lessons should read like **textbook pages** — prose paragraphs, inline visuals, concepts built progressively, real hand examples
- Key takeaways must summarize the actual **insight**, not just restate topic headers
- Large lessons should be broken into multiple focused lessons where it makes sense
- Every lesson should feel like it teaches one clear thing, not a laundry list

### Jargon rule (Tracks 1 and 2)
Jargon is **not banned** — it must be **introduced and defined** the first time it appears, then can be used freely afterward.

**Pattern:** First use → `"big blind (the larger forced bet, abbreviated BB from here on)"`. After that → `BB` is fine everywhere.

This applies to: BB, SB, UTG, CO, BTN, HJ, set, trips, open, limp, check-raise, c-bet, dry board, TPTK, equity, EV, PFR, VPIP, 3-bet, squeeze, and any other poker-specific term. Introduce terms **naturally as concepts are taught** — not all at once in a glossary.

### SVG Table component (BUILT — Step 10)

`src/components/table/PokerTable.tsx` — SVG oval felt + HTML absolutely-positioned seat pods.

**Architecture:** SVG provides only the oval shape and decorative rail. Seats, cards, bet labels, community cards, pot label are all HTML/CSS positioned over the SVG via a shared container. Framer Motion handles seat animations, community card reveals, and bet label appearances.

**ViewBox:** `0 0 720 460` — container uses `paddingBottom: 63.9%` for aspect-ratio preservation.

**Oval dimensions (Session 11 — thinned rail, 8-unit gap from felt to outer rail):**
- Rail outer: `cx=360 cy=225 rx=228 ry=142`
- Rail bevel: `rx=222 ry=136`
- Rail highlight: `rx=224 ry=138`
- Felt: `rx=220 ry=134` (unchanged)
- Inner ring: `rx=170 ry=100`

**Seat coordinates** (% [left, top] of container) — perfectly symmetric pairs, all confirmed outside the rail via ellipse test `(Δx/rx)²+(Δy/ry)²>1`:
```
BTN: [72, 87]   CO: [89, 47]   HJ: [68,  8]
UTG: [32,  8]   BB: [11, 47]   SB: [28, 87]
```
- BTN is bottom-right (hero/dealer seat) — symmetric with SB [28, 87] — ellipse: 1.800 ✅
- CO is right — symmetric with BB [11, 47] — ellipse: 1.372 ✅
- HJ is top-right — symmetric with UTG [32, 8] — ellipse: 1.866 ✅
- All seats sit just outside the oval rail, hugging its edge
- Community cards centered at [50%, 57%]
- Pot label at [50%, 43%]

**Ellipse test reference** (centre at [50%, 48.913%], rx%=33.333%, ry%=32.609%):
- Rail top at x=68% (HJ/UTG): y_rail_top = 21.47%. With correct centering, HJ/UTG pod bottom = 69.6px < 82px rail top ✅ (12.4px clearance)
- Never set HJ or UTG y above 10 — the badge would overlap the oval rail

⚠️ **Framer Motion centering bug (fixed Session 10):** When `scale` (or any transform) is in `animate`, Framer Motion takes ownership of the CSS `transform` property, silently overriding any `style={{ transform: 'translate(-50%,-50%)' }}`. Fix: remove `scale` from SeatPod's `animate` prop entirely (the yellow active badge handles active state visually). For elements that need both scale animation AND centering (bet chips, pot label), use Framer Motion's own `x`/`y` style values instead: `style={{ left: '61%', top: '68%', x: '-50%', y: '-50%' }}` — these compose correctly with `animate={{ scale }}`.

**Chip amount label coordinates** (~50% of the way from seat toward oval centre [50%, 49%]):
```
BTN: [61, 68]   CO: [70, 48]   HJ: [59, 28]
UTG: [41, 28]   BB: [30, 48]   SB: [39, 68]
```
⚠️ Chip display is **text labels only** (e.g. "2.5bb") — there are intentionally no chip graphics.

**Dealer button:** D-chip on the green felt near BTN — `DEALER_POS = { BTN: [68, 65] }`. SVG coordinates: `x = (lp/100)*720, y = (tp/100)*460`. Δx=129.6, Δy=74. Center felt test: (129.6/220)²+(74/134)² = **0.652** ✅. Edge felt test (chip radius 11 SVG units): **0.752** ✅. Positioned 3% ABOVE `BET_POS.BTN = [61, 68]` — no overlap when BTN bets. Community cards at [50%, 57%] — D chip at y=65% has 8% vertical clearance from that area. **No SB/BB token chips anywhere on the table** — the BLIND_POS constant and its rendering block were removed in Session 7.

**SeatPod card position:** By default, hole cards render **above** the position badge. For UTG and HJ only (top seats), hole cards render **below** the badge — pass `cardsBelow={pos === 'UTG' || pos === 'HJ'}` to `SeatPod`. This prevents cards from overlapping the oval rail for top seats.

**Fold animation:**
- Folded seat: `opacity: 0.18` + `filter: grayscale(100%)` — strong "ghost" effect
- Hole cards disappear entirely when folded (fixed-height container preserves layout)
- Stack label hidden when folded
- **Fold timing:** each fold fires individually at the exact step it appears in actionHistory (real-time, not batched). Multi-street drills show folds on the correct street at the correct step.

**Community card reveal:**
- Stacked layer approach — placeholder (opacity 0.18) always present as base layer, never unmounts
- Face-up card absolutely positioned on top, animates in from `rotateY: 90 → 0` (spring)
- Zero flash between placeholder and face-up card

**Props:**
```typescript
interface PokerTableProps {
  config: TableVisualConfig      // seats, boardCards, potBB, dealerPosition, annotations
  activePosition?:  string | null
  foldedPositions?: string[]
  betsPerSeat?:     Partial<Record<string, number>>
  livePotBB?:       number
  revealedBoardCount?: number
  actionLabels?:    Partial<Record<string, { text: string; labelKey: number }>>
  // actionLabels restored in Session 11 — black pill labels with formatted text
}
```

**Used in:**
- `ContentRenderer` — renders `table-visual` lesson blocks
- `DrillAnimator` — drives animated drill playback

`src/components/cards/PlayingCard.tsx` — HTML div card component.
- `size`: `'xs'` (22×30px) | `'sm'` (32×44px) | `'md'` (44×60px)
- Face-down: dark blue gradient, subtle white border
- Face-up: white background, suit-colored rank + symbol
- Used inside SeatPod (xs), community card area (sm/md)

### Drill animation system (BUILT — wired to SVG PokerTable)

Architecture:
- `src/utils/parseActionHistory.ts` — parses `actionHistory` strings into `ActionStep[]` (includes `betAmountBB?: number` for bet label display)
- `src/components/scenario/DrillAnimator.tsx` — drives `<PokerTable>` with live animation state
- `src/components/scenario/ScenarioCard.tsx` — phase machine: `animating → deciding → answered`

Features:
- **Single speed only** — `STEP_MS = 1600` ms between steps (deliberate, readable pace — no speed controls)
- **Start button + 750ms delay** — animation does NOT auto-play on load. A prominent `▶ Start` button is shown; clicking it sets `started=true` immediately (button disappears), then fires `setPlaying(true)` after **750ms** via `startDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null)`. `handleReplay` clears `startDelayRef.current` and resets `started=false, playing=false`. `activeForTable` and `completedActions` are gated on BOTH `started` AND `playing` — nothing highlights or logs during the 750ms pre-animation pause.
- Fold: seat ghosts to opacity 0.18 + grayscale, hole cards disappear, bet cleared; **stack label remains visible** at the same reduced opacity (no longer hidden) — no text label (visual fade suffices)
- **Per-seat action label pills** (restored Session 11, gold amount added Session 12) — `actionLabels: Partial<Record<string, { text: string; labelKey: number }>>` prop on PokerTable. Rendered at `[lp, tp-5]` relative to BET_POS with opacity keyframe `[0,1,1,0]` over 1.4s, keyed by `labelKey: Date.now()`. Format: `'Check'`, `'Call 2.5bb'`, `'Raise 2.5bb'`, `'Bet 3bb'`. Cleared on street change and Replay. **No gold header narration** — the `<AnimatePresence>` block with yellow per-action text was removed; only the street-change label (`— Flop —`) remains in the header. **Two-tone pill styling**: action verb (`'Raise'`, `'Call'`, `'Bet'`) rendered as `<span class="text-white">`, amount (`'2.5bb'`) rendered as `<span class="text-yellow-400">` (casino gold). `'Check'` has no amount and stays fully white. Split logic: `const spaceIdx = label.text.indexOf(' ')` — if ≥0, verb = text before space, amount = text after; else render as single white span.
- **Persistent chip amount labels** (subtle style at BET_POS): show each player's total street contribution as a persistent `bg-black/60 border border-gray-500/30 rounded px-1.5 py-0.5 text-white/70 text-[9px] font-medium` label. Styled via Framer Motion `x: '-50%', y: '-50%'` centering (not CSS transform — avoids Framer Motion override). Clears on street change and Replay only.
- Stack tracking: `stacksPerSeat` state decrements for ALL players (not just hero) as bets/raises/calls are committed
  - `facingBetRef = useRef(0)` tracks the last bet/raise amount for implicit "calls" without explicit amounts
  - Reset `facingBetRef.current = 0` on street change and handleReplay
  - Explicit bet amounts parsed by parseActionHistory (`betAmountBB` field) take priority over facingBetRef
- Street change: bets collect into pot, board cards reveal (3/4/5)
- **Chips persist at decision point** — `advance()` done branch does NOT collect bets into pot. Chips stay visible in front of each seat at the decision point so player can see what's committed this street. Pot shows the accumulated total from prior streets only. Cleared on Replay only.
- **Multi-street replay** — animation plays ALL prior streets before the decision point: preflop → flop (for flop drills), preflop → flop → turn (for turn drills), preflop → flop → turn → river (for river drills). Pot builds from `initialPotBB=1.5` (blind pot) through each street
- Replay + "Continue to decision" buttons after animation completes
- **"↺ Restart" button during playback** — visible only while animation is running (`started && !done`). Calls `handleReplay`, resetting everything to the pre-start static state (same as Replay). Styled as `bg-gray-700 hover:bg-gray-600 text-gray-300` to match the post-animation Replay button. Shown alongside Pause and "Skip →" in the controls row.
- **"⏸ Pause / ▶ Resume" button during playback** — toggles `paused` state (`const [paused, setPaused] = useState(false)`); gated on `started && !done`. `paused=true` causes the `useEffect` timer to skip (`if (!started || !playing || done || paused) return`), freezing the animation at the current step. `handleReplay` resets `paused=false`. Label toggles: `paused ? '▶ Resume' : '⏸ Pause'`. Same styling as Restart. `activeForTable` and action log remain visible while paused (step is frozen, not cleared).
- "Skip →" button during playback (shown only after Start clicked; shortened from "Skip animation →")
- Action log shows completed steps below table (empty until Start clicked)
- `activeForTable` and `completedActions` are null/empty before Start is clicked AND during the 750ms pre-animation pause (`!started || !playing`) — no seat highlighted, no log entries pre-animation
- Decision prompt appears only after animation done
- **StrictMode-safe pot collection** — `betsRef = useRef<Partial<Record<string,number>>>({})` mirrors `betsPerSeat` synchronously. All pot totals are read from `betsRef.current` and `setPotBB` is called outside any `setBetsPerSeat` functional updater. This prevents React StrictMode from double-invoking `setPotBB` (which previously caused pot to show ~2× correct value).

⚠️ **initialPotBB must always be 1.5** — ScenarioCard passes `initialPotBB={1.5}` (NOT `scenario.potSizeBB`). The animation rebuilds the pot from scratch; passing the decision-point pot causes double-counting.

⚠️ **actionHistory strings must use explicit per-player actions for every street** — never use "Both bet/call" or similar summaries. The parser skips tokens with no recognized position pattern. Example of correct format: `'BTN raises 2.5bb, BB calls. Flop: A♥ J♣ 4♦. BB checks, BTN bets 3bb, BB calls. Turn: 7♠. BB checks, BTN bets 4bb, BB calls. River: 2♥. BB checks.'`

⚠️ **Critical implementation note:** `allSteps` in DrillAnimator MUST be memoized with `useMemo(() => parseActionHistory(actionHistory), [actionHistory])`. Without memoization, `allSteps` gets a new array reference on every render, causing `applyStep`/`advance` useCallback deps to change every render, which triggers the `useEffect` in a tight runaway timer loop (~340 timers/second).

⚠️ **parseActionHistory tokenization:** The split regex is `/,|\.(?=\s|$)/` — splits on commas OR periods followed by whitespace/end-of-string only. This preserves decimal amounts like "2.5bb" and "3.75bb" intact. Do NOT use `/[,.]/` which would split "2.5bb" into ["2", "5bb"] and break betAmountBB extraction.

⚠️ **parseActionHistory skip patterns** — these token patterns are skipped and return `null` (not parsed as action steps):
- `'hero is first to act'` — informational phrase, not an action
- `'action on hero'` — informational phrase
- `'action folds to'` — e.g. "Action folds to Hero in UTG" was incorrectly parsed as UTG folding (UTG matched first in POSITION_PATTERNS before Hero)
- Tokens containing `\bboard\b` with no position — avoid interpreting board descriptions as actions

⚠️ **actionHistory must use UTG-first preflop order** — all actionHistory strings must open with the full fold sequence starting from UTG: e.g. `'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: ...'`. Never start with just `'BTN raises 2.5bb...'` — this skips the UTG→HJ→CO→BTN→SB→BB order and produces wrong animations. Shorthand like `'Action on UTG.'` is acceptable for drills where no prior action has occurred.

### Lesson quiz system (BUILT — Step 3 of Session 5)

`src/components/learn/LessonQuizSection.tsx` — end-of-lesson quiz UI.

**Lesson page section order:** Key Takeaways → **Quiz** → Drills (optional)
- Quiz comes BEFORE drills. Completing the quiz marks the lesson done and navigates away.
- Drills are visible below the quiz as optional practice.

**Flow:** All questions shown at once → select answer → immediate correct/wrong feedback per question → submit when all answered → score summary → auto-navigate to next lesson after 1.8s.

**Placeholder fallback:** If `lesson.quiz` is absent or empty, shows 3 generic position-concept placeholder questions with a "Coming soon" callout. Drop in real questions (as `LessonQuizQuestion[]` on the `Lesson.quiz` field) with zero structural changes.

**Completion paths:**
- Submit quiz → `recordQuizResult()` + `completeLesson()` → navigate after 1.8s
- Skip quiz → `completeLesson()` → navigate immediately (marks ✅ completed, NOT ⏭ skipped)

⚠️ Skip quiz calls `completeLesson` (not `skipLesson`) so it marks the lesson as fully complete. This prevents any looping behavior and is consistent with the "skip = done" UX.

**Score threshold:** 67% (2/3) shown as "passed" in green; below shows yellow with suggestion to re-read.

Quiz types live in `src/types/lesson.ts`:
```typescript
interface LessonQuizQuestion {
  id: string
  question: string
  options: LessonQuizOption[]   // { id, label }
  correctOptionId: string
  explanation: string
}
```

Quiz attempts tracked in `progressStore` via `recordQuizResult(lessonId, score, total)` → appended to `lessonQuizResults: Record<string, LessonQuizAttempt[]>` (persisted to localStorage).

### Open Table breakdown (post-hand analysis)
- Show **correct / acceptable / wrong** at each hero decision point
- **2–3 sentence explanation** referencing the relevant concept tag
- Show a **simplified preflop range chart** when the key mistake involves **position** — this triggers at **any street** (not just preflop mistakes)
- No full EV calculations in v1
- Reveal opponent hole cards at showdown
- Highlight winning hand cards on the board
- **No side pot logic in v1** (post-MVP)
- Opponent AI: tendency-based — tight/loose/aggressive/passive affect VPIP, PFR, AF, c-bet frequency, fold-to-c-bet

---

## Build Order — Accurate Current State

- [x] **Step 1** — Project scaffold (Vite + React + TS + Tailwind v4 + Router + Zustand)
- [x] **Step 2** — TypeScript types (`src/types/`: poker, lesson, scenario, track, progress)
- [x] **Step 3** — Curriculum data (10 tracks, all lesson shells, 7 full lessons T1+T2, 20 seed scenarios)
- [x] **Step 4** — Zustand stores + localStorage persistence
- [x] **Step 5** — AppShell + routing skeleton (all page shells exist)
- [x] **Step 6** — Onboarding flow (choice screen → track select → quiz → learn)
- [x] **Step 7** — Learn home screen (all 10 track cards, always unlocked, progress bars)
- [x] **Step 8** — Track page (lesson list, ✅/⏭ indicators, test-out button)
- [x] **Step 9** — Lesson page + reference lesson ("The 6 Positions", Track 2, Lesson 1) — browser-verified and approved
- [x] **Step 10** — SVG table component (`src/components/table/PokerTable.tsx` + `src/components/cards/PlayingCard.tsx`) — browser-verified; wired into ContentRenderer and DrillAnimator
- [x] **Step 11** — Drill animation system — SVG PokerTable wired in; speed controls removed; single 1050ms pace; fold/bet/street animations all working
- [x] **Step 3b** — Lesson quiz UI (`LessonQuizSection.tsx`) — placeholder questions, answer/feedback/score flow, skip path, progress tracked; wired into LessonPage
- [x] **Session 6 polish** — 7 fixes applied and browser-verified:
  1. Seat positions redesigned (BTN bottom-right, BB left, clockwise layout)
  2. Fold animation — opacity 0.18 + grayscale(100%), hole cards disappear
  3. Community card reveal — stacked layer approach, zero flash
  4. Stack tracking — live stacks decrement per bet/raise/call; `useMemo` fix for `allSteps`; decimal tokenization regex fixed
  5. Dealer button — single D chip on BTN only (was already correct; coordinates updated)
  6. Quiz skip button — now calls `completeLesson` (marks ✅, not ⏭)
  7. Quiz reordered before drills — lesson page order: Key Takeaways → Quiz → Drills
- [x] **Session 7 polish** — 4 fixes applied and browser-verified:
  1. Seat positioning — oval shrunk (rx=240 ry=150), seats repositioned as perfectly symmetric pairs all outside the rail; BTN [72,92] ↔ SB [28,92], CO [92,47] ↔ BB [8,47], HJ [68,8] ↔ UTG [32,8]
  2. Dealer button + SB/BB tokens — `BLIND_POS` constant and SB/BB chip rendering removed entirely; D chip on BTN seat only at [67,82]; SVG y-conversion uses `*460`
  3. Animation speed — `STEP_MS` increased from 1050 → 1600ms for more deliberate, readable pace
  4. Multi-street replay — `initialPotBB` fixed to `1.5` in ScenarioCard (was wrongly passing `scenario.potSizeBB`); `scenario-river-001` actionHistory rewritten with explicit per-player actions (was using unparseable "Both bet/call" summaries); pot now builds correctly from blind pot through all prior streets
- [x] **Session 8 polish** — 3 fixes applied and browser-verified:
  1. Seat repositioning — nudged all 6 seats inward to hug oval rail: BTN [72,78] ↔ SB [28,78], CO [87,47] ↔ BB [13,47], HJ [68,17] ↔ UTG [32,17]; D chip moved inside the felt at [65,70] (ellipse value 0.621 ✅); BET_POS updated accordingly
  2. Non-hero stack tracking — added `facingBetRef = useRef(0)` in DrillAnimator; all players (not just hero) now have stacks decrement when they bet/raise/call; implicit "calls" (no explicit amount in text) use facingBetRef for the deduction
  3. Per-seat action labels — all player actions now display a self-fading white pill label at BET_POS: bets/raises show full capitalized action string, calls show "Calls Xbb", checks show "Check"; labels use Framer Motion keyframe opacity [0,1,1,0] over 1.5 s with Date.now() as re-trigger key; new `actionLabels` prop on PokerTable
- [x] **Session 9 polish** — 4 fixes applied and browser-verified:
  1. UTG/HJ seat positions — moved from y=17 to y=8 so badge bottoms clear the oval rail top (rail top at x=68% is y≈21.47%; badge bottom at y=8% is 17.14% — safely above rail). Ellipse test: 1.866 ✅. BET_POS for HJ/UTG updated from [59,33]/[41,33] → [59,28]/[41,28]
  2. Action label formatting — defensive `.replace(/(\d)\s+bb/gi, '$1bb')` strip in DrillAnimator removes any spaces before "bb" in label text (e.g. "Bets 11 bb" → "Bets 11bb")
  3. Preflop action order — 29 actionHistory strings updated across 9 data files to start with UTG-first fold sequence (UTG → HJ → CO → BTN → SB → BB). `parseActionHistory` now skips "action folds to" and "action on hero" informational phrases that were incorrectly parsed as position actions. Shorthand "Action on UTG." used for drills where hero is first actor
  4. Pot StrictMode fix — added `betsRef = useRef<Partial<Record<string,number>>>({})` as synchronous mirror of `betsPerSeat`; pot collection at street-change now reads from `betsRef.current` and calls `setPotBB` outside any functional updater, preventing React StrictMode double-invocation
- [x] **Session 10 polish** — 4 fixes applied and browser-verified:
  1. Seat centering fix — root cause: `animate={{ scale }}` in SeatPod overrides `style.transform: translate(-50%,-50%)` in Framer Motion. Fix: removed `scale` from SeatPod `animate` entirely (active state shown by yellow badge). All SEAT_POS recalculated for correct centering: BTN[72,87] ↔ SB[28,87], CO[89,47] ↔ BB[11,47], HJ[68,8] ↔ UTG[32,8]. BET_POS updated: BTN[61,68] CO[70,48] HJ[59,28] UTG[41,28] BB[30,48] SB[39,68]. DEALER_POS: BTN[66,77]. Bet chip and pot label motion.divs changed from `style.transform` to Framer Motion `x`/`y` style values to correctly compose with `scale` animation.
  2. Start button — animation no longer auto-plays; `started` state gates everything; `▶ Start` button shown pre-animation; `handleReplay` resets to pre-start (static table, Start button reappears); `activeForTable` and `completedActions` return null/[] until started
  3. Removed per-seat black action label bubbles — `actionLabels` prop removed from PokerTableProps; all `bg-black/85` pill rendering removed from PokerTable; DrillAnimator `actionLabels` state and all `setActionLabels` calls deleted
  4. Street-contribution chip labels — per-seat bet amounts now styled as subtle `bg-black/60 border border-gray-500/30 text-white/70 text-[9px] font-medium rounded` (not gold); chips persist at the decision point (advance() done branch no longer collects bets); pot shows prior-street total only; player sees pot + chip labels = total at stake
- [x] **Session 11 polish** — 5 fixes applied and browser-verified:
  1. Dealer button on felt — DEALER_POS updated from `BTN: [66,77]` to `BTN: [64,73]`; felt test (100.8/220)²+(110.8/134)² = 0.894 ✅ (chip now clearly on green felt, not brown rail)
  2. UTG/HJ cards below badge — `cardsBelow` prop added to SeatPod; UTG and HJ render hole cards below their position badge (not above), preventing overlap with the oval rail for top seats; all other seats unchanged
  3. 500ms start delay — `startDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null)` added; `handleStart` sets `started=true` immediately (button disappears) then fires `setPlaying(true)` after 500ms; `activeForTable` and `completedActions` gated on `!started || !playing` so nothing animates during the pause; `handleReplay` clears the timer
  4. Action labels overhauled — gold header narration (`<AnimatePresence>` with yellow per-action text) removed entirely; `actionLabels` prop restored to PokerTable with black pill rendering at `[lp, tp-5]` (BET_POS offset -5%); formatted text: `'Check'`, `'Call 2.5bb'`, `'Raise 2.5bb'`, `'Bet 3bb'`; opacity keyframe [0,1,1,0] over 1.4s; only street-change label remains in header
  5. Rail thinned — outer rail shrunk from rx=240/ry=150 to rx=228/ry=142 (8-unit gap to felt vs. 20 before); bevel rx=222/ry=136, highlight rx=224/ry=138; felt unchanged at rx=220/ry=134; all 6 seats verified still outside new outer rail
- [x] **Session 12 polish** — 4 fixes applied and browser-verified:
  1. D chip moved up — DEALER_POS updated from `BTN: [64,73]` to `BTN: [64,68]`; Δy=87.8; felt test (100.8/220)²+(87.8/134)² = 0.639 ✅ (chip positioned higher on felt, more visible above BTN seat cards)
  2. Start delay increased to 750ms — `setTimeout(() => setPlaying(true), 500)` → `750`; quarter-second longer pause before animation begins
  3. Restart button during animation — "↺ Restart" button added to `started && !done` controls branch; calls `handleReplay` (full reset to pre-start); styled `bg-gray-700 hover:bg-gray-600 text-gray-300` matching post-animation Replay button; displayed alongside "Skip animation →"
  4. Gold amount in action pill labels — pill text split at first space: verb (`Raise`, `Call`, `Bet`) → `<span class="text-white">`, amount (`2.5bb`) → `<span class="text-yellow-400">`; `Check` (no space) stays all white; split logic: `const spaceIdx = label.text.indexOf(' ')`
- [x] **Session 14 polish** — 5 fixes applied and browser-verified:
  1. Pause/Resume button — `paused` state added to DrillAnimator; `⏸ Pause` / `▶ Resume` toggle visible during `started && !done`; freezes timer without resetting animation state; `handleReplay` resets `paused=false`; same styling as Restart button
  2. Dealer button moved down — `DEALER_POS.BTN` updated from `[64,68]` to `[64,74]`; 6% vertical separation from BET_POS.BTN `[61,68]`; felt test (100.8/220)²+(115.4/134)² = 0.952 ✅; no longer overlaps with bet label
  3. Stack visible when folded — removed `!isFolded` condition from SeatPod stack display; stack label inherits fold opacity (0.18) from parent `motion.div`; all seats show stack after folding at reduced opacity
  4. Start button hover fixed — changed `hover:bg-gray-900` → `hover:bg-gray-700`; was blending with panel background (#1a3225); now clearly shifts to #2e5340 on hover
  5. "Coming soon" text cleaned — removed "Step 14!" from OpenTable page; now reads "Open Table Mode is coming soon."
- [x] **Session 13 content expansion** — 6 tasks completed, 0 TypeScript errors:
  1. Cleaned up orphaned `src/data/scenarios/seed/turn-river.ts` → moved to `src/data/scenarios/archive/`
  2. **Track 3 full lessons** — 6 individual .ts files written at full textbook quality (3-Betting Value vs Bluff, Facing a 3-Bet, 4-Bet/5-Bet Dynamics, Cold Calling, Limp-Reraise, Squeeze Play). Each has 6-10 prose content blocks, 3-5 drills, 3 quiz questions.
  3. **Track 4 full lessons** — 6 individual .ts files written (Range Thinking, Equity Realization, Pot Odds/Implied/RIO, SPR, MDF and Alpha, Bluff-to-Value Ratios). Same quality standard.
  4. **Track 5 full lessons** — 6 individual .ts files written (Board Texture, Range/Nut Advantage, C-Bet Strategy, Check-Raising, Donk/Probe Betting, Multiway Pots).
  5. **Track 6 full lessons** — 5 individual .ts files written (What Sizing Accomplishes, Pot Geometry, Geometric Sizing, Block Betting, Overbetting).
  6. **Tracks 7-10** — already properly stubbed via `makeStubLesson()`, no changes needed.
  7. **30 new seed drill scenarios** added: scenario-pre-017 through 026, scenario-flop-015 through 021, scenario-turn-009 through 013, scenario-river-009 through 016. Cover Track 3-6 concepts: squeeze, 3-bet pots, cold calls, c-bet decisions, check-raises, overbets, block bets, pot geometry, MDF.
  8. **40 new conceptual quiz questions** added to `src/data/quiz/questionBank.ts` (q-066 through q-105). Total now 105 questions. Tracks 3-6 coverage added in 4 sections.
- [x] **Session 15 — Curriculum restructure** — Full 10-track restructure applied:
  1. Track 2: Added new `lesson-02-03-preflop-hand-categories`, renumbered opening-ranges→04, bb-defense→05
  2. Track 3 ↔ Track 4 content swap: T4 core concepts → T3 (8 lessons, 2 new: ev-thinking, hand-reading); T3 preflop dynamics → T4 (7 lessons, 1 new: responding-to-raise)
  3. Track 5: Added 3 new lessons (position-postflop, showdown-value, semi-bluffing), renumbered existing to 05/06/08/09
  4. Track 6: Merged pot-geometry + geometric-sizing into lesson-06-02-pot-and-geometric-sizing, renumbered block-betting→03, overbetting→04
  5. Track 7: Replaced hand-reading stub with new cbet-oop stub
  6. Track 8: Reordered stubs (effective-stack first)
  7. Track 9: Reordered stubs (gto-vs-exploitative first), renamed sizing-tells→sizing-timing-tells, added table-selection
  8. Track 10: Removed ev-thinking (moved to T3), tilt is now first, added variance-results
  9. All quiz bank lessonId references updated globally
  10. CLAUDE.md updated with full lesson inventory table
- [x] **Session 16 — Track 7-10 full lesson content** — 17 lessons written across 4 tracks, 0 TypeScript errors:
  1. **Track 7 (Multi-Street Play)** — 5 full lessons: The Float, Delayed C-Bet, Double/Triple Barrel Bluffing, When to Give Up on a Bluff, C-Betting Out of Position. 15 drills, 15 quiz questions.
  2. **Track 8 (Stack Depth)** — 3 full lessons: Effective Stack Concept, Short Stack Play (Under 40bb), Deep Stack Adjustments. 9 drills, 9 quiz questions.
  3. **Track 9 (Exploitative Play)** — 5 full lessons: GTO vs Exploitative Play, Player Types, Adjusting Strategy to Exploit Tendencies, Bet Sizing and Timing Tells, Table Selection. 18 drills, 15 quiz questions.
  4. **Track 10 (Mental Game)** — 4 full lessons: Tilt Recognition and Management, Bankroll Management, Session Planning and Stop-Loss Rules, Variance and Results-Oriented Thinking. 13 drills, 12 quiz questions.
  5. All tracks now have full lesson files; `makeStubLesson()` is no longer used anywhere. Total: 53 lessons, 182 lesson drills, 240 total scenarios.
- [x] **Step 16** — Full lesson content for all Tracks 1-10 ✅ COMPLETE
- [x] **Session 17 — UI polish pass** — 3 fixes applied and browser-verified, 0 TypeScript errors:
  1. **Dealer button chip edge test** — fixed DEALER_POS from [64,74] to [65,68]; previous position only passed the center test (0.952) but the chip EDGE (radius=11 SVG units) overflowed the felt (edgeTest=1.09). New position: centerTest=0.671, edgeTest=0.780 ✅ — full chip clearly inside felt
  2. **DrillAnimator `overflow-hidden` removed** — root div was `rounded-xl overflow-hidden`; at mobile 375px this clipped BB/CO seat pods at [11%,47%] and [89%,47%] positions. Removed `overflow-hidden`; `border-radius` alone clips the background without clipping children, so rounded corners still render correctly. All 6 seats now fully visible at mobile.
  3. **Progress page redesigned** — removed all score/correct/incorrect framing; replaced 2-stat grid with 4-activity stats: "Lessons completed", "Tracks explored", "Drills practiced", "Concepts touched"; renamed "Concept Mastery" → "Concepts Explored"; removed colored bars (red/yellow/green based on %) and correct/attempted counts; concepts now sorted by most practiced (not % correct); no grades, no pass/fail anywhere on the page
- [x] **Session 18 — Polish + wiring** — 5 fixes applied and browser-verified, 0 TypeScript errors:
  1. **D chip overlap fix** — DEALER_POS.BTN moved from [65,68] to [66,60]; chip is now 8% ABOVE BET_POS.BTN [61,68], eliminating overlap when BTN bets at any viewport; centerTest=0.419, edgeTest=0.495 ✅; separation from BET_POS: 51.5 SVG units (16.6px vertical gap at desktop, 1.8px at mobile)
  2. **Beta badge on drill scenarios** — subtle amber outline badge ("β Beta") added top-right of every ScenarioHeader; "Auto-generated · pending expert review" note below stack/pot line; HTML `title` tooltip on badge; appears in Drill Bank, lesson drills, and Lesson Drills revisit
  3. **Beta notice on quiz sections** — "β Beta — questions pending expert review" amber text added below "🎯 Lesson Quiz" section header in LessonQuizSection; applies to all lessons
  4. **Active filter chips now gold** — FilterBar.tsx: changed `bg-red-600 text-white` → `bg-yellow-400 text-gray-900`; matches casino gold accent used throughout the app
  5. **Quiz question bank wired to lessons** — LessonPage.tsx now pulls questions from `QUESTION_BANK` filtered by `lessonId`; Fisher-Yates shuffle per session; up to 5 questions shown; falls back to `lesson.quiz` then placeholder if bank has nothing; "Coming soon" banner no longer shows for T1–T6 lessons that have real bank questions
- [ ] **Step 12** — Practice: Drill Bank polish (concept tag filter — many more tags now available)
- [ ] **Step 13** — Practice: Lesson Drills revisit polish
- [ ] **Step 14** — Practice: Open Table Mode (game engine in `src/engine/`, opponent AI, GTO advisor)
- [ ] **Step 15** — Progress tab polish (quiz attempt history per lesson)

### Pause Points

1. ~~After Step 10~~ — **DONE** — SVG table verified in browser and wired in.

2. **Before writing the remaining 18 MVP lessons** — The reference lesson (Positions, T2) was already approved. Write all 18 remaining lessons in Step 16 now that the table component is ready.

---

## Next Session Priorities (in order)

1. **Step 12 — Drill Bank concept tag filter** — filter bar is missing T3–T10 concept tags; add them to CONCEPT_TAGS and FilterBar so players can filter by concept
2. **Step 13 — Lesson Drills revisit polish** — Lesson drills page should show the quiz section (currently shows drills only)
3. **Step 15 — Progress tab further polish** — show quiz attempt history per lesson; `getLatestQuizResult(lessonId)` available in progressStore
4. **Step 14 — Open Table** (largest remaining feature) — game engine in `src/engine/`, opponent AI, GTO advisor

---

## What NOT to Do

- ❌ No component library (no shadcn, MUI, Radix, Headless UI)
- ❌ No chart library
- ❌ No markdown parser
- ❌ No backend, no auth, no user accounts
- ❌ No side pot logic in Open Table
- ❌ Do not show "6-max" to the user — always "No Limit Texas Hold'em"
- ❌ Do not lock tracks or show lock icons — all content is always accessible
- ❌ Do not throw jargon at beginners — introduce and define on first use
- ❌ Do not add `noUnusedLocals` suppressions — fix the lint errors instead
- ❌ Do not start a new build step without confirming previous step compiled clean (`npx tsc --noEmit`)

---

## Key File Paths (Quick Reference)

| What | Where |
|---|---|
| All TS types | `src/types/index.ts` (re-exports from poker/lesson/scenario/track/progress) |
| Track registry | `src/data/tracks/index.ts` → `ALL_TRACKS`, `TRACK_MAP` |
| Lesson registry | `src/data/lessons/index.ts` → `ALL_LESSONS`, `LESSON_MAP` |
| Scenario registry | `src/data/scenarios/index.ts` → `ALL_SCENARIOS` |
| Concept tags | `src/data/concept-tags.ts` → `CONCEPT_TAGS` |
| Stub lesson helper | `src/data/lessons/stub-lesson.ts` → `makeStubLesson()` |
| Progress store | `src/store/progressStore.ts` |
| UI/filter store | `src/store/uiStore.ts` |
| Open Table store | `src/store/tableStore.ts` (startHand/submitHeroAction are stubs) |
| className util | `src/components/common/cn.ts` |
| localStorage util | `src/utils/storage.ts` (prefix: `'pokeriq:'`) |
| Format helpers | `src/utils/format.ts` (formatBB, cardToString, SUIT_COLORS, etc.) |
| Action history parser | `src/utils/parseActionHistory.ts` → `parseActionHistory()`, `POSITION_FULL_NAMES` |
| SVG poker table | `src/components/table/PokerTable.tsx` → `PokerTable`, `PokerTableProps` |
| Playing card | `src/components/cards/PlayingCard.tsx` → `PlayingCard`, `PlayingCardProps` |
| Lesson quiz UI | `src/components/learn/LessonQuizSection.tsx` → `LessonQuizSection` |
| App routing | `src/App.tsx` |
| CSS + theme | `src/index.css` |
| Vite config | `vite.config.ts` |
| Dev server config | `.claude/launch.json` (port 5173, `npm run dev`) |

---

## Lesson Content — What Exists

> **Note on file locations:** After the Session 15 curriculum restructure, Track 3 and Track 4 content physically lives in each other's folders (track-03/ and track-04/) because the entire content of each track was swapped. The lesson `id` and `trackId` fields in each file are authoritative — the folder is just physical storage.

### Track 1: Foundations (3 lessons)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-01-01-hand-rankings | `track-01/hand-rankings.ts` | Hand Rankings | 3 | ✅ Full content |
| lesson-01-02-game-structure | `track-01/game-structure.ts` | Game Structure | 2 | ✅ Full content |
| lesson-01-03-basic-actions | `track-01/basic-actions.ts` | Basic Actions | 3 | ✅ Full content |

### Track 2: Position & Ranges (5 lessons)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-02-01-positions | `track-02/positions.ts` | The 6 Positions | 5 | ✅ Full content |
| lesson-02-02-position-advantage | `track-02/position-advantage.ts` | Why Position Changes Everything | 3 | ✅ Full content |
| lesson-02-03-preflop-hand-categories | `track-02/preflop-hand-categories.ts` | Preflop Hand Categories | 3 | ✅ Full content — NEW in Session 15 |
| lesson-02-04-opening-ranges | `track-02/opening-ranges.ts` | Opening Ranges by Position | 3 | ✅ Full content |
| lesson-02-05-bb-defense | `track-02/bb-defense.ts` | Big Blind Defense | 3 | ✅ Full content |

### Track 3: Core Concepts (8 lessons — all full content)

> Files physically live in `track-04/` (old content) and `track-03/` (new files). IDs and trackIds are authoritative.

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-03-01-range-thinking | `track-04/range-thinking.ts` | Thinking in Ranges, Not Hands | 3 | ✅ Full content |
| lesson-03-02-pot-odds-implied | `track-04/pot-odds-implied.ts` | Pot Odds, Implied Odds, Reverse Implied Odds | 4 | ✅ Full content |
| lesson-03-03-equity-realization | `track-04/equity-realization.ts` | Equity vs Equity Realization | 3 | ✅ Full content |
| lesson-03-04-ev-thinking | `track-03/ev-thinking.ts` | Expected Value: The Language of Good Decisions | 3 | ✅ Full content — NEW in Session 15 |
| lesson-03-05-spr | `track-04/spr.ts` | SPR: The Stack-to-Pot Ratio | 3 | ✅ Full content |
| lesson-03-06-hand-reading | `track-03/hand-reading.ts` | Hand Reading: Narrowing Opponent Ranges | 3 | ✅ Full content — NEW in Session 15 |
| lesson-03-07-mdf-alpha | `track-04/mdf-alpha.ts` | MDF and Alpha (The Math Behind Calling Bluffs) | 3 | ✅ Full content |
| lesson-03-08-bluff-value-ratios | `track-04/bluff-value-ratios.ts` | Bluff-to-Value Ratios by Street | 4 | ✅ Full content |

### Track 4: Preflop Dynamics (7 lessons — all full content)

> Files physically live in `track-03/` (old content) and `track-04/` (new files). IDs and trackIds are authoritative.

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-04-01-responding-to-raise | `track-04/responding-to-raise.ts` | Responding to a Preflop Raise | 3 | ✅ Full content — NEW in Session 15 |
| lesson-04-02-3bet-value-vs-bluff | `track-03/3bet-value-vs-bluff.ts` | 3-Betting for Value vs as a Bluff | 4 | ✅ Full content |
| lesson-04-03-facing-3bet | `track-03/facing-3bet.ts` | Facing a 3-Bet | 4 | ✅ Full content |
| lesson-04-04-cold-calling | `track-03/cold-calling.ts` | Cold Calling vs 3-Betting | 4 | ✅ Full content |
| lesson-04-05-4bet-5bet-dynamics | `track-03/4bet-5bet-dynamics.ts` | 4-Bet and 5-Bet Dynamics | 4 | ✅ Full content |
| lesson-04-06-squeeze-play | `track-03/squeeze-play.ts` | Squeeze Play | 4 | ✅ Full content |
| lesson-04-07-limp-reraise | `track-03/limp-reraise.ts` | Limp-Reraising from the SB | 3 | ✅ Full content |

### Track 5: Postflop Fundamentals (9 lessons — all full content)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-05-01-board-texture | `track-05/board-texture.ts` | Reading Board Texture | 4 | ✅ Full content |
| lesson-05-02-range-nut-advantage | `track-05/range-nut-advantage.ts` | Range Advantage vs Nut Advantage | 4 | ✅ Full content |
| lesson-05-03-position-postflop | `track-05/position-postflop.ts` | Position Postflop: IP vs OOP | 3 | ✅ Full content — NEW in Session 15 |
| lesson-05-04-showdown-value | `track-05/showdown-value.ts` | Showdown Value and Pot Control | 3 | ✅ Full content — NEW in Session 15 |
| lesson-05-05-cbet-strategy | `track-05/cbet-strategy.ts` | C-Bet Strategy: When and How Much | 5 | ✅ Full content |
| lesson-05-06-check-raising | `track-05/check-raising.ts` | Check-Raising: Offense and Defense | 4 | ✅ Full content |
| lesson-05-07-semi-bluffing | `track-05/semi-bluffing.ts` | Semi-Bluffing: Betting With a Draw | 3 | ✅ Full content — NEW in Session 15 |
| lesson-05-08-donk-probe-betting | `track-05/donk-probe-betting.ts` | Donk Betting and Probe Betting | 4 | ✅ Full content |
| lesson-05-09-multiway-pots | `track-05/multiway-pots.ts` | Multiway Pot Strategy | 4 | ✅ Full content |

### Track 6: Bet Sizing (4 lessons — all full content)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-06-01-what-sizing-accomplishes | `track-06/what-sizing-accomplishes.ts` | What Your Bet Sizing Communicates | 4 | ✅ Full content |
| lesson-06-02-pot-and-geometric-sizing | `track-06/pot-and-geometric-sizing.ts` | Pot Geometry and Geometric Sizing | 4 | ✅ Full content — MERGED from 2 lessons in Session 15 |
| lesson-06-03-block-betting | `track-06/block-betting.ts` | Block Betting: Control with Small Bets | 4 | ✅ Full content |
| lesson-06-04-overbetting | `track-06/overbetting.ts` | Overbetting: Pressure with the Nuts | 4 | ✅ Full content |

### Track 7: Multi-Street Play (5 lessons — all full content)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-07-01-the-float | `track-07/the-float.ts` | The Float | 3 | ✅ Full content |
| lesson-07-02-delayed-cbet | `track-07/delayed-cbet.ts` | The Delayed C-Bet | 3 | ✅ Full content |
| lesson-07-03-double-triple-barrel | `track-07/double-triple-barrel.ts` | Double and Triple Barrel Bluffing | 3 | ✅ Full content |
| lesson-07-04-when-to-give-up | `track-07/when-to-give-up.ts` | When to Give Up on a Bluff | 3 | ✅ Full content |
| lesson-07-05-cbet-oop | `track-07/cbet-oop.ts` | C-Betting Out of Position | 3 | ✅ Full content |

### Track 8: Stack Depth (3 lessons — all full content)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-08-01-effective-stack | `track-08/effective-stack.ts` | Effective Stack Concept | 3 | ✅ Full content |
| lesson-08-02-short-stack-play | `track-08/short-stack-play.ts` | Short Stack Play (Under 40bb) | 3 | ✅ Full content |
| lesson-08-03-deep-stack-adjustments | `track-08/deep-stack-adjustments.ts` | Deep Stack Adjustments | 3 | ✅ Full content |

### Track 9: Exploitative Play (5 lessons — all full content)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-09-01-gto-vs-exploitative | `track-09/gto-vs-exploitative.ts` | GTO vs Exploitative Play | 4 | ✅ Full content |
| lesson-09-02-player-types | `track-09/player-types.ts` | Player Types and Their Tendencies | 4 | ✅ Full content |
| lesson-09-03-exploiting-tendencies | `track-09/exploiting-tendencies.ts` | Adjusting Your Strategy to Exploit Tendencies | 4 | ✅ Full content |
| lesson-09-04-sizing-timing-tells | `track-09/sizing-timing-tells.ts` | Bet Sizing and Timing Tells | 3 | ✅ Full content |
| lesson-09-05-table-selection | `track-09/table-selection.ts` | Table Selection and Game Selection | 3 | ✅ Full content |

### Track 10: Mental Game (4 lessons — all full content)

| ID | File | Title | Drills | Status |
|---|---|---|---|---|
| lesson-10-01-tilt | `track-10/tilt.ts` | Tilt Recognition and Management | 4 | ✅ Full content |
| lesson-10-02-bankroll-management | `track-10/bankroll-management.ts` | Bankroll Management | 3 | ✅ Full content |
| lesson-10-03-session-planning | `track-10/session-planning.ts` | Session Planning and Stop-Loss Rules | 3 | ✅ Full content |
| lesson-10-04-variance-results | `track-10/variance-results.ts` | Variance and Results-Oriented Thinking | 3 | ✅ Full content |

---

## Scenario Bank — What Exists

**240 total scenarios** in `ALL_SCENARIOS` (seed + lesson drills merged and deduplicated):

**Seed scenarios (76):**
- Preflop (26): Opens by position, 3-bet pots, squeeze, cold calls, BB defense, facing 3-bets, limp-reraise, 4-bet/5-bet
- Flop (21): c-bet dry/wet boards, check-raises, range advantage, multiway, donk bets, 3-bet pots
- Turn (13): barrels, delayed c-bets, float plays, geometric sizing, check-raise on turn
- River (16): value bets, bluff-catches, overbets, block bets, MDF decisions, river check-raises

**Lesson drills (182, auto-included via `ALL_LESSONS.flatMap(l => l.drills)`):**
- Track 1: 8 drills (3 hand-rankings + 2 game-structure + 3 basic-actions)
- Track 2: 17 drills (5 positions + 3 position-advantage + 3 preflop-hand-categories + 3 opening-ranges + 3 bb-defense)
- Track 3: 24 drills across 8 lessons (core concepts: range thinking, pot odds, equity, EV, SPR, hand reading, MDF, bluff ratios)
- Track 4: 26 drills across 7 lessons (preflop dynamics: responding to raise, 3-betting, facing 3-bet, cold call, 4-bet, squeeze, limp-reraise)
- Track 5: 34 drills across 9 lessons (postflop fundamentals including IP/OOP, showdown value, semi-bluffing)
- Track 6: 16 drills across 4 lessons (bet sizing: combined pot-geometric sizing lesson)
- Track 7: 15 drills across 5 lessons (multi-street: float, delayed c-bet, barrels, give-up, c-bet OOP)
- Track 8: 9 drills across 3 lessons (stack depth: effective stack, short stack, deep stack)
- Track 9: 18 drills across 5 lessons (exploitative play: GTO vs exploit, player types, tendencies, sizing tells, table selection)
- Track 10: 13 drills across 4 lessons (mental game: tilt, bankroll, session planning, variance)

---

## Stores — Key Behaviors

### progressStore
- `completeLesson(lessonId)` — adds to `completedLessonIds`, removes from skipped
- `skipLesson(lessonId)` — adds to `skippedLessonIds` (no-op if already completed)
- `testOutTrack(trackId, lessonIds)` — marks track as tested out AND marks all its lessons as skipped
- `recordDrillResult(result)` — updates `drillResults` synchronously; updates `conceptMastery` asynchronously via dynamic `import('../data/scenarios')` to avoid circular deps
- `isLessonDone(id)` — true if completed OR skipped
- `hasTestedOut(trackId)` — checks `testedOutTrackIds` array
- `recordQuizResult(lessonId, score, total)` — appends `LessonQuizAttempt` to `lessonQuizResults[lessonId]`
- `getLatestQuizResult(lessonId)` — returns `{ score, total }` for the most recent attempt, or undefined
- All state auto-persists to localStorage on every change via `subscribeWithSelector`

### uiStore
- Holds `drillFilters` (street/position/potType/conceptTag/difficulty — all default `'all'`)
- `setDrillFilter`, `resetDrillFilters`

---

## Current Status

**Last updated:** Session 18

**TypeScript:** Clean compile, 0 errors

**Dev server:** `npm run dev` → port 5173 (configured in `.claude/launch.json`)

### What is working end-to-end
- Onboarding flow (choice → optional quiz → learn)
- Learn home with all 10 track cards (always unlocked, no lock icons)
- Track pages with lesson lists and ✅/⏭ indicators
- Lesson pages with full ContentRenderer (text, list, callout, range-grid, hand-example, **table-visual renders SVG PokerTable**)
  - `table-visual` wrapper: `pt-10 pb-20` (with caption) / `pt-10 pb-10` (no caption) for UTG/HJ headroom
  - Caption rendered in normal document flow after the aspect-ratio div (not `absolute -bottom-6` inside it)
  - `hand-example` descriptions use `dangerouslySetInnerHTML` + `**→<strong>` regex (same as all other block types)
- **SVG PokerTable** — oval felt table, 6 perfectly symmetric seats (BTN[72,87] CO[89,47] HJ[68,8] UTG[32,8] BB[11,47] SB[28,87]), dealer button D-chip at BTN[68,65] on green felt (centerTest=0.652, edgeTest=0.752 ✅), positioned above BET_POS.BTN [61,68] (3% higher) to prevent overlap when BTN bets, hole cards (UTG/HJ render cards below badge), community cards, pot, chip amount labels, transient action label pills (verb white + amount gold), Framer Motion animations. Thinner rail: outer rx=228/ry=142, felt rx=220/ry=134.
- **PlayingCard component** — face-up/face-down, three sizes, used in seat pods and community area
- **Drill animation** — SVG PokerTable driven by DrillAnimator; Start button gates animation (no auto-play); fold (ghost)/chip amount labels/street change/pot accumulation all animated; ALL players' stacks track correctly; 1600ms pace; multi-street replay; Replay returns to pre-start static state; pot no longer doubles in StrictMode (betsRef fix); chip labels persist at decision point (not collected in done branch). DrillAnimator root div uses `rounded-xl` WITHOUT `overflow-hidden` — border-radius clips background but not children, so BB/CO seat pods at [11%,47%] and [89%,47%] remain unclipped at all viewport widths.
- **Preflop animation order** — all 29 actionHistory strings start with UTG-first fold sequence; parseActionHistory skips informational "action folds to" / "action on hero" phrases
- **Lesson quiz** — `LessonQuizSection` appears BEFORE drills on every lesson page; real questions pulled from `QUESTION_BANK` by lessonId (Fisher-Yates shuffled, up to 5 per session); falls back to `lesson.quiz` then placeholder "coming soon" if no bank questions; "β Beta — questions pending expert review" notice in quiz header; quiz attempts tracked in progressStore
- **Beta badges** — `ScenarioHeader` shows amber "β Beta" badge top-right on every drill scenario card (Drill Bank, lesson drills, Lesson Drills revisit) with HTML tooltip + "Auto-generated · pending expert review" note; `LessonQuizSection` shows matching amber beta notice below the quiz section header
- **Active filter chips** — `bg-yellow-400 text-gray-900` (casino gold) for active state; matches app's gold accent color system
- Placement quiz (real for T1/T2, "coming soon" stub for T3–T10)
- Drill Bank with filters, 240 scenarios, `key`-based reset on next drill
- Lesson Drills revisit page
- Progress page — activity-based stats (lessons completed, tracks explored, drills practiced, concepts touched); no scores, no pass/fail; "Concepts Explored" section shows concepts with drills practiced (sorted by most practiced); placement quiz retake links per track
- Home dashboard with stats and "continue" CTA
- 5-tab navigation: Home / Learn / Drills / Open Table / Progress
- Casino felt green color palette across all UI
- Primary CTA buttons updated to `bg-black hover:bg-gray-900` in LessonPage and LessonQuizSection

### What is stubbed / incomplete
- **Open Table** — page shell exists, game engine not built (Step 14)
- **Drill Bank concept tag filter** — filter bar only shows street/position/potType/difficulty; concept tags not yet filterable (T3–T10 tags missing from FilterBar)
