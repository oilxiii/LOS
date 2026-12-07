GUNDAM ASSEMBLE — LOS CHECKER ALPHA 0.5.7
Unofficial tabletop companion · separate from the main game

QUICK START
Extract ZIP. Open index.html in a desktop browser to run locally.
For mobile/PWA, host the entire folder on an HTTPS static web host. On iOS use Safari > Share > Add to Home Screen; on Android use Chrome's install/add to home screen menu when available. Offline cache is designed to populate after first successful online load. No external libraries or network calls are required for calculations.

CONTROLS
Select a map. Starting Garrisons are placed automatically. ADD UNIT selects faction and piece with searchable roster; then the piece appears at its faction Base with a pulsing DRAG TO MOVE hint. Drag it to an empty hex to place it; staged pieces are not combatants or LOS blockers. Multiple staged pieces at a base are stacked with a count; the latest is moved first. Tap a staged piece to remove it. Tap a piece to open its attack menu. Hold ~300 ms or drag directly from a piece, release to move and open the side command panel. The panel remains stationary while dragging. Occupied hexes reject placement. Green pulse = legal range/LOS preview, red = blocked LOS, orange = engagement limitation. AoE previews union of all six directions; no rotation controls. Enemy target summaries are a union of possible targets, not a claim they are hit simultaneously. Valid enemy targets gently shake during an attack or enemy-targeted ability. English-first menus include smaller Thai captions. Removed Garrisons appear in the bottom supply tray; tap to return to their previous hex if empty. Drag blank map to pan; pinch or mouse wheel to zoom; FIT resets view. Setup menu can clear movable pieces or restore starting Garrisons. The latest setup is saved locally if browser storage is enabled.

SOURCE AND LIMITATIONS
Map data and LOS engine copied from Beta15.7.16-Permet-CharKick-Fix. Includes both maps, 18 selectable unit definitions (Secret and GQX excluded from picker and restored board), 3 RWS types and Garrisons. Attacks use data.js weapon ranges and engine.js LOS; selected range-based abilities are represented separately in checker.js. This is a geometry aid, not a full legality engine; timing, card costs, statuses, upgrades, movement effects, ownership of RWS, resource tokens that have moved or been collected, and conditional effects are not fully simulated. Fixed base locations follow original map. Green on empty hexes is a geometry preview, not a claim that an empty hex is a legal target. Original map objective/energy/upgrade icons are static references. No full physical iPhone/Android testing yet. Service worker not verified on a real HTTPS origin in this environment. Title uses the original main-game logo and a cropped scene from approved artwork; landscape uses responsive composition, not newly drawn side extensions. Browser test was executed with inline scripts and mocked storage due to blocked local URL navigation. Real device and PWA installation testing remain outstanding.

TESTS
node test-checker.js (Node.js optional; no Node required to use app).
178 attack/ability preview smoke cases across maps and rotations, 7 LOS assertions, 16 AoE union regression cases. Chromium browser simulation tested Garrison removal/restore and saved supply, occupied hex rejection, AoE preview, non-overlapping side menu in both orientations, add/drag placement, long-press and immediate mouse drag, long-press and immediate emulated touch drag, landscape touch drag; no JS errors in these flows. Actual phones and installed PWA remain untested.

ALPHA 0.3 CHECKS: Base staging for both factions, mouse and emulated touch placement, enemy target animation, bilingual commands, stacked staged units, saved staging state and landscape touch placement tested in Chromium with mocked storage. Staged pieces are excluded from checker state.

ALPHA 0.4 — TERRAIN ACCURACY PREVIEW
The side rail lists eligible targets, distance, coordinates, elevation, attacker and target water penalties, total terrain Accuracy, base dice count and minimum raw D10 face for Hit or Critical. Natural 1 misses; 9–10 are Critical, with Wing Zero EW intrinsic Zero System at 7+. Elevation contributes +1/0/-1 according to relative height, regardless of difference magnitude; each endpoint in water contributes -1. No upgrades, Corax, tactic effects, temporary statuses or conditional bonuses included. Saturated Fire is a raw 9+ Critical-only roll (terrain does not modify it); Burst Attack uses Char's Heat Hawk; other non-attack-roll abilities are labeled separately. AoE does not target allies. The six Secret/GQX units are excluded from selection and filtered out when loading a setup. Original source definitions/assets remain in the package for provenance and compatibility.
TESTS: 130 attack/ability smoke cases, 7 LOS assertions, 8 AoE union cases, 2 base staging cases, 720 raw D10 face comparisons against the original engine, plus roster, eligible target and special ability checks. Chromium simulation confirmed 22 picker entries (18 units, 3 RWS, 1 Garrison), excluded-unit search, per-target summary including different water penalties and 6+ target, and earlier touch/mouse/staging/landscape regression flows. No actual phone/PWA test.

ALPHA 0.5 — PUSH / PULL PREVIEW
Choose Shoulder Bash (critical), Hunter’s Edge (ability), Tail Blade or Heat Rod (pre-attack Pull). Eligible target cards include a route selector and PLAY PREVIEW. The route selector enumerates every in-bounds legal direction at each step, including choosing to stop early. The original engine's pushDirectionOptions, pullDirectionOptions and forcedPushStep evaluate movement and collisions. Animated ghost and impact overlay do not mutate pieces or stored setup. Collision damage is 2 to the moved piece, and 2 to an occupied unit/RWS/Garrison when the engine reports an occupied collision. Higher terrain or base collision damages the moving piece only. Edge is not a damaging collision. Hunter's Edge also deals 1 direct damage if the target remains on the board. Pull recalculates terrain Accuracy / hit threshold at the hypothetical endpoint if combat continues. No attack roll, HP loss, shields, reactions, defeat or tactic execution is simulated. Critical-triggered movement is conditional, not guaranteed. The existing off-board drop bounds guard was added; other issues from Alpha 0.4 audit are not included in this feature patch. Node regression checks plus Chromium mobile-viewport route selection, animation and board immutability passed. Actual devices / installed PWA remain untested.

ALPHA 0.5.1 — FIT-FIRST RESPONSIVE LAYOUT
Portrait: fit the full board at the top, put scrollable command/target preview beneath it. Landscape: fit the full board on the left, use the remaining width for larger scrollable commands on the right. Compact viewports retain a minimum command area, so map may scale down to fit; FIT restores the complete board. Menu selection and dragging do not resize the board. Rotation retains pieces, selected action and view. No changes to rules or calculation logic.

Alpha 0.5.2 — Map-first floating panel
- Battlefield fills the workspace in portrait and landscape; panel visibility does not resize the map.
- Drag the panel header to reposition it. Minus/plus collapses/expands the panel.
- ACT / DATA pages separate controls from target results. Select one target at a time; Accuracy and Push/Pull remain available. On very short screens only, body can scroll if unusually long content cannot fit.
- UI-only change: LOS/range/accuracy/forced movement calculation unchanged from 0.5.1.
- Chromium simulated viewport QA, not physical mobile hardware.

Alpha 0.5.3 — Unified panel and faction feedback
- Actions, selected target details, and Switch Side are in one movable panel; collapse remains available. On very short displays, internal scrolling remains available.
- Selected and staged units retain their team-colored rim; selection uses a separate gold outline. The panel header also displays the current faction.
- No calculation changes.

Alpha 0.5.4 — All action/target options visible as buttons; forced movement uses arrow navigation. Hunter’s Edge targets adjacent enemies, including enemy Garrisons and RWS, not only units. Main game files unchanged.

Alpha 0.5.5 — Portrait horizontal panel
- Portrait: full-width bottom overlay, actions on the left and target data on the right; collapse/expand and vertical dragging retained. Portrait and landscape panel positions independent. Landscape styling unchanged. Board dimensions remain independent of the panel. Short viewports can scroll within the panel. No rules changes.

Alpha 0.5.6 — Directional AoE and targeting feedback
- Title scene drifts subtly; LOS title glows. Respects reduced-motion preferences.
- AoE uses one of six directions; arrows rotate the real engine-derived footprint. Initial direction favors eligible enemy units, then total targets.
- Unit targets sort before Garrison/RWS. A thin yellow crosshair marks the selected target; AoE marks all eligible targets in the selected direction.
- Manually selected targets remain selectable; terrain preview is still per target.
- No engine, map, or base terrain formula changes.

Alpha 0.5.7 — Visible title animation
- Title scene drifts over six seconds, with a cyan scan band and a moving highlight across LOS CHECKER. Respects reduced-motion settings. No gameplay changes. New service worker cache version.
