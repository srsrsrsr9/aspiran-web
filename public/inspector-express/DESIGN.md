# Inspector Express: design notes

**Exam:** SSC CGL (Tier-I). **Brand:** Aspiran (not yet live for this exam, so the end button collects interest). **Languages:** English and Hindi (Hinglish voice). **Made:** 2026-12-17.

## The run
You are a newly posted customs inspector on the Jugnu Express. A courier of the Laddoo Gang has gold hidden in sweet boxes and is running down the train. Four legs, one per section of the train: sleeper, AC, pantry car, and general coaches to the luggage van.

- **Board:** a side-on runner through a coach, drawn on canvas. The inspector runs on the left; the smuggler appears on the right when you get close.
- **Main action 1, dodge:** jump suitcases, kettles and feet in the aisle; duck hanging towels, bags and lamps. Up/Space or the Jump button, Down or the Duck button, or swipe on the scene. A hit slows you and lets him gain 3 m.
- **Main action 2, speed gates:** every coach door is a question from one of the four Tier-I parts (Quant, Reasoning, English, General Awareness), with three options (keys 1 to 3). A right answer opens the door and closes the gap by 10 to 20 m; a combo of right answers adds more and speeds up your run. A wrong answer or a timeout lets him gain 10 m. After each door you see the shortcut (Quant, Reasoning) or the fact (English, GA) and its source.
- **Main action 3, whistle:** each right answer charges the whistle by a quarter. When full, press it (or W) to stop the smuggler for a moment and gain ground.
- **Main action 4, luggage tag:** at the end of each leg you open the gang's tag with a letter-shift code (shown one known pair, decode the next word).
- **Debrief with Nair madam:** your section-wise score for the leg, her one-line comment, and briefing questions (the paper's structure and general awareness) as recall cards. Settings can change here.
- **Win:** be within 20 m of him at the end of leg 4 and he is caught. Missing an earlier leg does not end the run.

## Pace, difficulty and timing
- Standard: 8 doors a leg (2 from each part), 32 in total. Rush: 4 doors a leg (1 from each part), door timers ×0.85, shorter run stretches; about 7 minutes. Relaxed: no door timers, the gap does not grow while you think, briefing questions have no countdown.
- Learner: ×1.5 time, one obstacle per stretch, a hint that removes one wrong option, level-1 questions. Aspirant: two obstacles, mixed levels. Topper: ×0.7 time, three obstacles, levels 2 and 3, no hints, bonus points.
- Expected time for a person: each door is about 5 s of running, a few seconds of thinking and a few seconds reading the shortcut, so about 15 to 18 s a door. 32 doors, four tags and four debriefs come to about 12 to 14 minutes on Standard. The headless #test run plays at 14× speed and finishes in about 21 s (Standard) and 10 s (Rush).
- Questions (doors, tags and briefings) take about a third of the run; the rest is running, dodging and the chase.

## Grade
Accuracy % + best combo (up to 8) + briefing answers × 0.8 + tags × 2 + 4 on Topper + 4 for the catch. A+ at 100, A at 88, B at 72, C at 56. A good run (A or better) shows "Try it harder".

## Roles
Customs inspector (playable). Income Tax inspector and Audit officer are shown as "coming soon" with an "I want this" button that sends game_vote. Both are real CGL posts, named generically.

## Tracking props
game_end: day = leg reached, gems = best combo, ms = right doors, gov = points.

## Safety and tone
- No violence: the chase ends with the courier caught and the sweets returned. Nobody is hurt; a hit is just bumping into luggage.
- The jokes are about the train (the pantry car steam, the uncle's feet in the aisle, the laddoo boxes), never about the player.
- Political and historical items are stated as dated facts with neutral wording.
- No real train, gang, company or person. Names checked (see SOURCES.md).

## Accessibility
- All text at least 16 px; meter for the gap has role="meter" and a text value; status messages go to a live region under the scene.
- Reduced motion turns off the hit flash and shakes; nothing flashes more than three times a second.
- Every control works by keyboard: Up/Space, Down, W, 1 to 3, Enter.

## Differences from the other games
District Dispatch is a map; Mandal Rush is a map of pins; Cyclone Command is a coast; this is the only side-scrolling runner, the only game where the questions are physical doors, and the only one with a chase.
