# Scam Busters: design notes

**Exam:** SBI PO. **Brand:** Aspiran (not yet live for this exam, so the end button collects interest). **Languages:** English and Hindi (Hinglish voice); the sample scam messages stay in English in both, as the exam's error-spotting does. **Made:** 2026-12-17.

## The run
One week on the fraud response desk of Tarang Bank, an invented bank. Four shifts make the four levels: Monday the KYC wave, Tuesday the prize flood, Wednesday the festival sale (QR codes and online selling), Thursday the mule network.

- **Board:** a fraud desk: an inbox of forwarded alerts, then case cards, each with a "money still safe" meter that drains while the case is open.
- **Main action 1, inbox triage:** each shift starts with three forwarded alerts (two on Rush). Mark each Genuine or Scam, and see why.
- **Main action 2, spot the error (English):** each case shows a short sample scam message in four parts, A to D. The gang reuses the same broken English, so tapping the part with the grammar error links the case. The corrected form, the grammar rule and the message's warning sign follow, with a source.
- **Main action 3, trace the mule account (reasoning):** cases alternate between a circular seating puzzle (six account holders round a table, facing the centre; generated so exactly one seating fits) and a blood-relation puzzle (16 templates with random names).
- **Main action 4, freeze:** once both steps are done, Freeze stops the transfer. The money saved depends on how much time is left.
- **Power-up:** after each case you call the customer and pick the right advice (a quick question). Two right answers charge the Hotline tip, which solves one step of a later case for free.
- **Debrief:** after each shift, the desk lead's line, the running totals and one quick question (Standard and Relaxed; on Rush, after shifts 2 and 4). Settings can change here.
- **Win:** save at least 55% of all the money at risk across the week.

## Money and time
- Each case puts ₹8,000 to ₹60,000 at risk. The transfer is held for checks for the first 40% of the case time, then drains steadily; at the end it is gone.
- Case time: 100 s on Standard and 75 s on Rush, times the difficulty factor (Learner ×1.5, Topper ×0.7). A wrong answer costs 12 s.
- Relaxed: no case timer and no countdowns; each wrong answer instead costs 10% of that case's money.
- Expected time for a person: about 60 to 75 s a case (12 cases on Standard), a short inbox each shift and four debriefs: about 13 to 15 minutes. Rush has 8 cases: about 7 minutes. The headless #test run plays at 14× speed and took 5 to 8 s.
- Recall (advice calls and debrief questions) takes about a fifth of play time; the error-spotting and puzzles are the main action, as the brief asks.

## Difficulty
- Learner: more time, a hint naming the grammar rule, a seating hint, simpler seating clues (right, left, opposite, next to) and level-1 relation puzzles.
- Aspirant: the full clue set, level 1 and 2 puzzles.
- Topper: less time, no hints, "second to the right/left" and "not next to" clues, four answer options for the seating puzzle, level 2 and 3 relations, bonus points.

## Grade
Share saved × 0.6 + right answers % × 0.3 + inbox % × 0.1 + debrief questions right + advice right × 0.5 + 4 on Topper. A+ at 92, A at 82, B at 70, C at 56. A or better shows "Try it harder".

## Roles
Fraud analyst (playable). Customer helpline and Branch officer are "coming soon" with an "I want this" vote.

## Tracking props
game_end: day = shift reached, gems = right answers, ms = cases opened, gov = percentage of money saved.

## Safety and tone
- No working scam script: every sample is a four-part fragment with a deliberate grammar error, no link, no phone number, no amount to send and no steps. It is labelled as a sample and followed at once by its warning sign.
- No real bank. Advice follows the RBI Ombudsman's BE(A)WARE booklet, the RBI's 2017 customer-liability circular and the national cybercrime helpline (1930, cybercrime.gov.in); it stays general.
- Jokes are about the printer, the chai and the scammers' grammar, never the player or the customers.

## Accessibility
- All text at least 16 px. Meters have role="meter". Message parts and answers are buttons at least 48 px tall.
- The Freeze button pulses gently, and not at all with reduced motion.
- Keyboard: A to D pick a message part, 1 to 4 pick an answer, F freezes, H uses the tip, G and S sort the inbox.
- The seating diagram has a text label, and every clue is also listed as text.

## Differences from the other games
The only desk-and-case game: no queue, map, runner or route. The round-table seating puzzle and the relation puzzles are new; Monday at the Branch uses a straight row.
