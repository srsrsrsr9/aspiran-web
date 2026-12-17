# Monday at the Branch: design notes

**Exam:** IBPS PO. **Brand:** Aspiran (not yet live for this exam, so the end button collects interest). **Languages:** English and Hindi (Hinglish voice). **Made:** 2026-12-17.

## The run
Your first Monday as a Probationary Officer at the Kulfipur branch of Peepal Public Bank, an invented public sector bank. Four hours make the four levels: 10 a.m. doors open, 12 noon salary-day rush, 2 p.m. after lunch (the printer misbehaves), 4 p.m. closing.

- **Board:** a branch floor seen from the officer's side: a queue of customer cards with patience bars, and four counters (Cash, KYC desk, Loan desk, Passbook printer).
- **Main action 1, routing:** tap a customer, then the counter they need (or Left/Right and 1 to 4). Cash and passbook customers wait in a short line at the counter and are served on a progress bar. The wrong counter costs patience and a little rating. A customer whose patience runs out leaves, and the rating drops.
- **Main action 2, KYC desk:** a card shows the form, the ID, the address bill, the photo and the signature against the branch checklist. Open the account or ask for the one thing that is missing.
- **Main action 3, loan desk (data interpretation):** a small table and a three-month income chart. Work out what share of income all the EMIs would take; the branch's 40% rule then approves or refuses, with the sum shown.
- **Main action 4, printer jam:** watch three repair steps, then press them in the same order.
- **Reasoning gate:** each hour starts with a staff rota puzzle (who sits at which counter), generated so that exactly one seating fits.
- **Power-up:** serving fills the chai meter. A chai break is a banking question; a right answer refills everyone's patience.
- **Debrief:** after each hour, the branch manager's line, the hour's numbers and quick questions (2, 1, 2, 1 on Standard; 1 on Rush). Settings can change here.
- **Win:** finish the day with the branch rating at 50 or more (it starts at 70).

## Pace, difficulty and timing
- Standard: 8, 9, 9 and 8 customers (34). Rush: 5 an hour (20), faster arrivals, desk timers ×0.85; about 7 minutes. Relaxed: no desk timers, patience drains at 60%, quick questions have no countdown.
- Learner: patience 60 s, arrivals every 8 s, hints on desk cards and the matching counter highlighted, round-number sums, simpler rota clues. Aspirant: 45 s, 7 s. Topper: 34 s, 6 s, close-together percentage options and harder rota clues, bonus points.
- Expected time for a person: arrivals take about 4 minutes of the day, desk cards about 15 to 20 s each (around 16 a day), four rota puzzles about 30 to 40 s each, and the debriefs about 2 minutes: about 12 to 14 minutes on Standard. The headless #test run plays at 14× speed and took 17 to 30 s on Standard and Relaxed and 10 to 14 s on Rush.
- Questions and puzzles take about a third of play time.

## Grade
Rating × 0.6 + right calls % × 0.4 + quick questions right + 4 on Topper − customers who left. A+ at 92, A at 82, B at 70, C at 56. A or better shows "Try it harder".

## Roles
Probationary Officer (playable). Clerk and IT Officer are "coming soon" with an "I want this" vote.

## Tracking props
game_end: day = hour reached, gems = right calls, ms = customers served, gov = final rating.

## Safety and tone
- No real bank, logo or person. Dated facts are stated "as of" the RBI statement of 4 December 2026.
- The KYC checklist and the 40% rule are the game bank's own, and the text says so; it is not lending or legal advice.
- Jokes are about the printer, the fan and the salary-day queue, never the player or the customers.

## Accessibility
- All text at least 16 px. Meters have role="meter". Status lines go to a live region.
- The jammed printer shakes twice, and not at all with reduced motion.
- Everything works by keyboard: Left/Right, 1 to 4, C, F, and Enter or Tab on cards.

## Differences from the other games
The only queue-and-counter game: no map, no runner, no triage slots. Data interpretation is a live calculation on a loan card, and reasoning is a generated seating puzzle.
