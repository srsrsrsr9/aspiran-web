# Junction Jam: design notes

**Exam:** RRB NTPC (Graduate level). **Brand:** Aspiran (not yet live for this exam, so the end button collects interest). **Languages:** English and Hindi (Hinglish voice). **Made:** 2026-12-17.

## The run
One festival day at Kulhadpur Junction, an invented station. Four rushes make the four levels: Morning locals, Festival eve (expresses), Evening fog (trains enter slowly) and Night goods (the loop line is busy).

- **Board:** a live track diagram: one approach line, three platform tracks (PF 1, PF 2 and Loop 3), one block section out to the next station, with a home signal, three starter signals and a block indicator.
- **Main action 1, route trains:** tap an arriving train card, then a track. Expresses fit PF 1 or PF 2, goods trains fit only Loop 3, locals fit anywhere. Only one train can use the approach at a time, so routes queue.
- **Main action 2, clear departures:** when a train has finished its stop, tap its track to give it the starter signal. It can leave only if the block section ahead is clear: one train per block section, as in absolute block working.
- **Main action 3, announce:** when an express arrives, tap the four parts of its station announcement in order (attention, train, platform or delay, line or apology). Topper adds a decoy part.
- **Power-up:** the chai stall fills as trains leave on time. Spending it asks one quick General Awareness question; a right answer cuts every waiting train's delay by 4 minutes.
- **Gates:** between rushes, the station manager's log asks one generated Maths or Reasoning gate (platform clock arithmetic, counts, average delay, train order, number series or letter codes) and one quick question (Standard and Relaxed; on Rush, after rushes 2 and 4). Settings can change here.
- **Win:** at least 60% of trains leave on time (within 5 game minutes; 8 on Relaxed).

## Time
- Trains per rush: 6, 7, 7 and 6 on Standard; 5 each on Rush. Arrival gap: 9.5 s (Learner 12 s, Topper 7.6 s), ×1.3 on Relaxed, ×0.85 on Rush (Topper keeps 7.6 s on Rush so that it stays winnable).
- Delay grows by one game minute per second while a train waits, queues or stands ready but blocked (×0.6 on Relaxed).
- Expected time for a person: about 3.5 minutes per rush including announcements, the gate and the quick question: about 13 to 15 minutes on Standard and about 7 to 8 on Rush. The headless #test run plays faster and took 17 to 38 s.
- Quick questions and gates take roughly a third of play time or less; routing and departures are the main action.

## Difficulty
- Learner: more time between trains, a hint on each gate, level-1 quick questions, a longer block section clear time.
- Aspirant: the full set, level 1 and 2 questions.
- Topper: shorter gaps, no hints, a decoy announcement part, harder gate types, level 2 and 3 questions, bonus points.
- Relaxed: no gate countdown; delays grow more slowly.

## Grade
On-time % × 0.6 + gates right % × 0.25 + announcements right % × 0.15 + quick questions right + 4 on Topper − wrong routes. A+ at 92, A at 82, B at 70, C at 56. A or better shows "Try it harder".

## Roles
Station master (playable). Goods Train Manager and Ticket Supervisor (both real graduate NTPC posts) are "coming soon" with an "I want this" vote. Station Master is not one of the 2026 graduate posts in the summaries read, so the game does not claim it is.

## Tracking props
game_end: day = rush reached, gems = gates and announcements right, ms = trains handled, gov = on-time percentage.

## Safety and tone
- No accidents, collisions or injuries: a train simply waits when the block is not clear, and the message says why. Fog only slows trains.
- No real train, station or railway official. Jokes are about the chai stall, the samosas and the festival crowd, never the player or the passengers.

## Accessibility
- All text at least 16 px, including the track labels (18 units in a 360-unit diagram, so at least 16 px on a 360 px screen). Meters have labels. Train cards and track buttons are at least 64 px tall.
- The diagram has a text label, and every state is also shown in the train cards and track buttons.
- Keyboard: Up and Down pick a train, 1 to 3 pick a track, C uses the chai.
- Reduced motion turns off bar animations; the fog is a still overlay.

## Differences from the other games
The only signalling and routing game: a live track diagram with a shared approach and a shared block section. Inspector Express (SSC CGL) is a runner on a train route; this one never moves the player, it moves the trains.
