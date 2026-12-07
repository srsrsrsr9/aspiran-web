// Hindi labs (7 Dec 2026, batch 1 of the Hindi pass: 17 of 108). Files: public/labs/play/hi/<slug>.html.
// Same code as the English lab, every on-screen string in Hindi. The rest arrive in later batches.
export type LabHi = { slug: string; title: string; hook: string };

export const LABS_HI: LabHi[] = [
  {slug: "floor", title: "बहुमत परीक्षण", hook: "त्रिशंकु विधानसभा। आप राज्यपाल हैं। किसे बुलाएँगे?"},
  {slug: "bill", title: "विधेयक से क़ानून", hook: "विधेयक को दोनों सदनों, गतिरोध और राष्ट्रपति तक ले जाइए।"},
  {slug: "defection", title: "दल-बदल विरोधी क़ानून", hook: "दल-बदलुओं से सरकार गिराकर देखिए। दसवीं अनुसूची क्या रोकती है?"},
  {slug: "amend", title: "संविधान संशोधन", hook: "साधारण, विशेष या विशेष के साथ राज्य: आपके बदलाव को कौन-सा बहुमत चाहिए?"},
  {slug: "emergency", title: "आपातकालीन प्रावधान", hook: "तीन में से कोई आपातकाल घोषित कीजिए और मंज़ूरी की घड़ी चलते देखिए।"},
  {slug: "president", title: "राष्ट्रपति निर्वाचन", hook: "हर मत का मूल्य निकालिए और वरीयताएँ चरण-दर-चरण गिनिए।"},
  {slug: "rajya", title: "राज्यसभा चुनाव", hook: "एकल संक्रमणीय मत, खेलकर समझिए।"},
  {slug: "election", title: "मत से सीट", hook: "वही मत, तीन तरह से गिने गए, तीन अलग-अलग सदन बनाते हैं।"},
  {slug: "coalition", title: "गठबंधन शक्ति", hook: "जब किसी दल के पास बहुमत न हो, तो असली शक्ति किसके पास है?"},
  {slug: "delimit", title: "परिसीमन", hook: "नई जनगणना पर लोकसभा फिर से बनाइए। किसकी सीटें बढ़ती हैं, किसकी घटती हैं?"},
  {slug: "fincom", title: "वित्त आयोग", hook: "हस्तांतरण का सूत्र तय कीजिए और हर राज्य का हिस्सा बदलते देखिए।"},
  {slug: "panchayat", title: "पंचायत आरक्षण", hook: "40 गाँवों में सरपंच पद आरक्षित कीजिए और रोटेशन चलाइए।"},
  {slug: "pendency", title: "अदालती बकाया", hook: "मामले आते हैं, मामले निपटते हैं: फिर भी ढेर क्यों बढ़ता जाता है?"},
  {slug: "vvpat", title: "VVPAT ऑडिट", hook: "मशीनों पर भरोसा करने के लिए कितनी पर्चियाँ गिननी होंगी?"},
  {slug: "policy", title: "मौद्रिक नीति", hook: "MPC की बैठक में बैठिए। रेपो दर तय कीजिए और अनुमान पढ़िए।"},
  {slug: "gst", title: "GST शृंखला", hook: "किसी उत्पाद को दुकान तक ले जाइए। इनपुट टैक्स क्रेडिट, चरण-दर-चरण।"},
  {slug: "msp", title: "MSP और मूल्य नियंत्रण", hook: "गेहूँ मंडी में न्यूनतम मूल्य तय कीजिए। किसे लाभ, कौन छूट जाता है?"},
];

export const labHi = (slug: string) => LABS_HI.find((l) => l.slug === slug);
export const labHiFile = (slug: string) => `/labs/play/hi/${slug}.html`;
