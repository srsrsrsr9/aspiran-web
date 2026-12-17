// "How to start" study plans for the state Group 1 exams (Dec 2026): free pages at /<exam>/how-to-start/, written for
// people searching how to begin. Each week names practice sets by their content id; the page links the ones that exist.
// No promise of a result anywhere: the plan is a way to begin, and the notification for the cycle always wins.

export interface StartWeek { weeks: string; focus: string; read: string; practise: string[] }
export interface StartPlan {
  exam: 'tspsc-group1' | 'appsc-group1';
  lede: string;
  firstWeek: string[];
  books: [string, string][];
  weeks: StartWeek[];
  day: [string, string][];
  stateTips: string[];
  faq: [string, string][];
}

export const START_PLANS: StartPlan[] = [
  {
    exam: 'tspsc-group1',
    lede: 'A plain plan for your first twelve weeks: what to read, in what order, and which practice sets to use as you go. It suits someone with about three to four hours a day. With less time, stretch each block; the order still works.',
    firstWeek: [
      'Download the latest TGPSC Group 1 notification and the scheme and syllabus from the commission\'s website, and keep them open beside you. Every choice below comes from them.',
      'Take one free practice set cold, before you study anything, such as the Telangana history set. Note your score only to compare later; it says nothing about where you will end up.',
      'Collect the basic books listed below. Start with what you have; you can add the rest over the first month.',
      'Fix a daily time and a place to study. A steady three hours beats an irregular eight.',
      'Start a single notebook (or a notes app) for facts you get wrong in practice. You will revise from it every week.',
    ],
    books: [
      ['History and culture of India', 'NCERT Class 6 to 8 history ("Our Pasts"), Class 12 "Themes in Indian History"; Bipan Chandra for the national movement'],
      ['Polity', 'NCERT Class 11 "Indian Constitution at Work", then a standard polity book of your choice'],
      ['Geography', 'NCERT Class 11 physical and India geography, Class 12 "India: People and Economy", and a good atlas'],
      ['Economy', 'NCERT Class 11 "Indian Economic Development"; the Union Budget and Economic Survey highlights'],
      ['Science and environment', 'NCERT Class 9 and 10 science; ISRO and environment ministry pages for current topics'],
      ['Telangana', 'Telangana Socio Economic Outlook (Planning Department), the state Budget speech, and Telugu Academy books on Telangana history, movement and culture'],
      ['Reasoning and data', 'Practise a few questions every day rather than reading theory'],
    ],
    weeks: [
      { weeks: 'Weeks 1 and 2', focus: 'Telangana history, from the Satavahanas to the Asaf Jahis', read: 'Telugu Academy Telangana history; NCERT for the national picture', practise: ['telangana-history-1', 'telangana-history-culture-2'] },
      { weeks: 'Weeks 3 and 4', focus: 'Indian polity and the Constitution', read: 'NCERT Class 11 polity, then the standard book chapter by chapter', practise: ['polity-1', 'polity-2'] },
      { weeks: 'Weeks 5 and 6', focus: 'Indian history and the national movement', read: 'NCERT Our Pasts and Themes; Bipan Chandra', practise: ['ancient-medieval-india-1', 'modern-india-1', 'indian-history-2'] },
      { weeks: 'Weeks 7 and 8', focus: 'Geography of the world, India and Telangana', read: 'NCERT geography with the atlas open', practise: ['india-geography-1', 'india-world-geography-2', 'telangana-geography-culture-1'] },
      { weeks: 'Weeks 9 and 10', focus: 'Economy, Telangana policies and the movement for statehood', read: 'NCERT economy; Socio Economic Outlook; the state Budget speech', practise: ['economy-1', 'economy-2', 'telangana-policies-1'] },
      { weeks: 'Weeks 11 and 12', focus: 'Science and technology, reasoning, then a full mock', read: 'NCERT science; ISRO and DRDO pages; reasoning every day', practise: ['science-environment-1', 'science-technology-2', 'reasoning-aptitude-1', 'reasoning-aptitude-2', 'full-mock-1'] },
    ],
    day: [
      ['Reading the week\'s subject', 'About 2 hours'],
      ['One practice set (25 questions) and its explanations', 'About 45 minutes'],
      ['Current affairs: Telangana and national news', 'About 30 minutes'],
      ['Your mistakes notebook', 'About 15 minutes'],
      ['Sunday', 'Revise the week from your notebook and retake the set you found hardest'],
    ],
    stateTips: [
      'Telangana appears across the syllabus: its history, the movement for statehood (1948 to 2014), its geography, its economy and its welfare schemes. Give it time every week, not just in one block.',
      'For policies and schemes, the latest state Budget speech and Socio Economic Outlook are the most reliable place to check figures and names, because schemes are renamed or changed.',
      'The Prelims scheme we checked has no negative marking. Even so, read each option fully; the paper rewards careful reading.',
    ],
    faq: [
      ['How do I start preparing for TGPSC Group 1?', 'Read the notification and syllabus first, take one practice set to see where you stand, collect the basic NCERT books and the Telangana sources, and then follow a subject order like the twelve-week plan on this page, practising 25 questions a day.'],
      ['Which subject should I start with for TGPSC Group 1?', 'Many aspirants begin with Telangana history and the statehood movement, because the state is asked about across several syllabus areas and the material is unfamiliar to people who studied for national exams. Polity is a good second subject.'],
      ['How many hours a day do I need?', 'This plan assumes three to four hours a day. With less time, take three or four weeks for each block instead of two; the order still works.'],
      ['Is this plan free?', 'Yes. This page and every practice set and full mock it links to are open to everyone, with no sign-up.'],
      ['Does following this plan guarantee selection?', 'No plan can promise a result. This page is a starting point; check the notification for your cycle and adjust the plan to your own strengths.'],
    ],
  },
  {
    exam: 'appsc-group1',
    lede: 'A plain plan for your first twelve weeks, built around the two Prelims papers: what to read, in what order, and which practice sets to use as you go. It suits someone with about three to four hours a day. With less time, stretch each block; the order still works.',
    firstWeek: [
      'Download the latest APPSC Group 1 notification (07/2026 at the time of writing) and its syllabus from the commission\'s website. Note the two papers and the one-third negative mark.',
      'Take one free practice set cold, before you study anything, such as the Andhra history set. Note your score only to compare later; it says nothing about where you will end up.',
      'Collect the basic books listed below. Start with what you have; you can add the rest over the first month.',
      'Fix a daily time and a place to study. A steady three hours beats an irregular eight.',
      'Start a single notebook (or a notes app) for facts you get wrong in practice. You will revise from it every week.',
    ],
    books: [
      ['History and culture (Paper I, Part A)', 'NCERT Class 6 to 8 history, Class 12 "Themes in Indian History"; Bipan Chandra for the national movement; Telugu Academy books on Andhra history and culture'],
      ['Polity and social justice (Part B)', 'NCERT Class 11 "Indian Constitution at Work", then a standard polity book of your choice'],
      ['Economy and planning (Part C)', 'NCERT Class 11 "Indian Economic Development"; the Andhra Pradesh Socio-Economic Survey and Budget speech'],
      ['Geography (Part D)', 'NCERT Class 11 and 12 geography and a good atlas, with Andhra Pradesh maps'],
      ['Science and technology (Paper II)', 'NCERT Class 9 and 10 science; ISRO, DRDO and energy ministry pages'],
      ['Mental ability (Paper II)', 'Daily practice of reasoning, arithmetic and data interpretation rather than reading theory'],
    ],
    weeks: [
      { weeks: 'Weeks 1 and 2', focus: 'Andhra history and culture, then the 2014 reorganisation', read: 'Telugu Academy Andhra history; the Andhra Pradesh Reorganisation Act in outline', practise: ['andhra-history-1', 'andhra-history-culture-2', 'reorganisation-2014-1'] },
      { weeks: 'Weeks 3 and 4', focus: 'Indian polity and the Constitution', read: 'NCERT Class 11 polity, then the standard book chapter by chapter', practise: ['polity-1', 'polity-2'] },
      { weeks: 'Weeks 5 and 6', focus: 'Indian history and the national movement', read: 'NCERT Our Pasts and Themes; Bipan Chandra', practise: ['ancient-medieval-india-1', 'modern-india-1', 'indian-history-2'] },
      { weeks: 'Weeks 7 and 8', focus: 'Geography of the world, India and Andhra Pradesh', read: 'NCERT geography with the atlas open', practise: ['india-geography-1', 'india-world-geography-2', 'ap-geography-economy-1'] },
      { weeks: 'Weeks 9 and 10', focus: 'Economy, planning and Andhra Pradesh policies', read: 'NCERT economy; the state Socio-Economic Survey and Budget speech', practise: ['economy-1', 'economy-2', 'ap-policies-1'] },
      { weeks: 'Weeks 11 and 12', focus: 'Paper II: science and technology and mental ability, then the full two-paper mock', read: 'NCERT science; reasoning and arithmetic every day', practise: ['science-environment-1', 'science-technology-2', 'reasoning-aptitude-1', 'reasoning-aptitude-2', 'full-mock-1-paper-1', 'full-mock-1-paper-2'] },
    ],
    day: [
      ['Reading the week\'s subject', 'About 2 hours'],
      ['One practice set (25 questions) and its explanations', 'About 45 minutes'],
      ['Mental ability practice for Paper II', 'About 20 minutes, every day'],
      ['Current affairs: Andhra Pradesh and national news', 'About 30 minutes'],
      ['Sunday', 'Revise the week from your mistakes notebook and retake the set you found hardest'],
    ],
    stateTips: [
      'Paper II gives 60 marks to mental ability. That rewards daily practice far more than last-minute reading, so keep 20 minutes for it every day from week one.',
      'With a third of a mark lost for each wrong answer, a blind guess among four options gains nothing on average. If you can rule out two options, a guess between the other two gains on average. Practise this judgement in every set, not only in the mock.',
      'Andhra Pradesh comes up in history, economy and geography. Use the state Socio-Economic Survey and Budget speech to check scheme names and figures, because schemes are renamed or changed.',
    ],
    faq: [
      ['How do I start preparing for APPSC Group 1?', 'Read the notification and syllabus first, take one practice set to see where you stand, collect the basic NCERT books and the Andhra Pradesh sources, and then follow a subject order like the twelve-week plan on this page, with mental ability practice every day.'],
      ['Which subject should I start with for APPSC Group 1?', 'Many aspirants begin with Andhra history and the 2014 reorganisation, because the state is asked about in several parts of Paper I. Mental ability for Paper II should start in the first week too, because it improves slowly with practice.'],
      ['Should I guess in APPSC Group 1 Prelims?', 'Each wrong answer costs a third of a mark. A blind guess among four options gains nothing on average, while a guess after ruling out two options gains on average. Decide for yourself, and practise the habit in mock tests.'],
      ['Is this plan free?', 'Yes. This page and every practice set and full mock it links to are open to everyone, with no sign-up.'],
      ['Does following this plan guarantee selection?', 'No plan can promise a result. This page is a starting point; check the notification for your cycle and adjust the plan to your own strengths.'],
    ],
  },
];

export const startPlan = (exam: string) => START_PLANS.find((p) => p.exam === exam)!;
