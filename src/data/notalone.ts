// "Not alone": the 24 motivation shorts (29 Nov 2026), English and Hindi, music only, no voice, 26–44 s each.
// Files: public/media/not-alone/<id>.<en|hi>.mp4 and .jpg (re-encoded to 540 px wide for the web, 4 Dec 2026).
// All 24 published without a separate fact check (owner, 4 Dec 2026).
export type Moti = { id: string; en: string; hi: string; dur: number };
export const NOT_ALONE: Moti[] = [
  { id: '01-five-desks', en: 'Five desks', hi: 'पाँच मेज़ें', dur: 35 },
  { id: '15-lonely-room', en: 'Alone is not lonely', hi: 'अकेले हैं, तन्हा नहीं', dur: 41 },
  { id: '02-one-dot', en: 'One dot', hi: 'एक बिंदु', dur: 37 },
  { id: '08-khana-khaya', en: 'Khana khaya?', hi: 'खाना खाया?', dur: 44 },
  { id: '05-forgetting-curve', en: 'The forgetting curve', hi: 'भूलने का ग्राफ़', dur: 36 },
  { id: '04-four-marks', en: 'Four marks', hi: 'चार नंबर', dur: 40 },
  { id: '03-study-for-her', en: 'Study for her', hi: 'उसके लिए पढ़िए', dur: 44 },
  { id: '07-chapter-three', en: 'Their chapter 20, your chapter 3', hi: 'उनका चैप्टर 20, आपका चैप्टर 3', dur: 42 },
  { id: '06-one-percent', en: 'One percent', hi: 'एक प्रतिशत', dur: 27 },
  { id: '09-buzz', en: 'Bzzz', hi: 'भिन्न्न', dur: 29 },
  { id: '10-nine-minutes', en: 'Nine minutes', hi: 'नौ मिनट', dur: 34 },
  { id: '11-i-dont-know', en: '"I don\'t know, sir"', hi: '"नहीं पता, सर"', dur: 36 },
  { id: '12-sleep', en: 'Sleep is on the syllabus', hi: 'नींद भी सिलेबस में है', dur: 41 },
  { id: '13-never-miss-twice', en: 'Never miss twice', hi: 'दो बार मत छोड़िए', dur: 33 },
  { id: '14-attempt-two', en: 'Attempt two', hi: 'दूसरा अटेम्प्ट', dur: 40 },
  { id: '16-newspaper', en: 'The syllabus, happening live', hi: 'सिलेबस, लाइव', dur: 31 },
  { id: '17-mock-fear', en: 'The cheapest mistakes', hi: 'सबसे सस्ती ग़लतियाँ', dur: 33 },
  { id: '18-one-topic-today', en: 'One topic today', hi: 'आज बस एक टॉपिक', dur: 31 },
  { id: '19-thirty-years', en: 'Rank is a day', hi: 'रैंक एक दिन की है', dur: 41 },
  { id: '20-no-one-checking', en: 'When no one is checking', hi: 'जब कोई नहीं देख रहा', dur: 36 },
  { id: '21-plan-b', en: 'Plan B is not betrayal', hi: 'प्लान B धोखा नहीं', dur: 42 },
  { id: '22-five-books', en: 'Fifty books or five', hi: 'पचास किताबें या पाँच', dur: 33 },
  { id: '23-night-before', en: 'The night before Prelims', hi: 'प्रीलिम्स से पहले की रात', dur: 39 },
  { id: '24-your-language', en: 'Your language is not a weakness', hi: 'आपकी भाषा कमज़ोरी नहीं', dur: 35 },
];
export const motiSrc = (m: Moti, lang: 'en' | 'hi') => `/media/not-alone/${m.id}.${lang}`;
