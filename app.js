// QUIZ QUESTIONS DATA
const QUIZ_QUESTIONS = {
  pocso: [
    {
      q: {
        en: "What is the legal age of a child under the POCSO Act?",
        hi: "पॉक्सो अधिनियम के तहत एक बच्चे की कानूनी उम्र क्या है?",
        te: "పోక్సో చట్టం ప్రకారం పిల్లల చట్టబద్ధమైన వయస్సు ఎంత?",
        ta: "போக்சோ சட்டத்தின் கீழ் ஒரு குழந்தையின் சட்டப்பூர்வ வயது என்ன?"
      },
      options: {
        en: ["14 years", "16 years", "18 years", "21 years"],
        hi: ["14 वर्ष", "16 वर्ष", "18 वर्ष", "21 वर्ष"],
        te: ["14 సంవత్సరాలు", "16 సంవత్సరాలు", "18 సంవత్సరాలు", "21 సంవత్సరాలు"],
        ta: ["14 ஆண்டுகள்", "16 ஆண்டுகள்", "18 ஆண்டுகள்", "21 ஆண்டுகள்"]
      },
      correct: 2,
      explanation: {
        en: "Under Section 2(1)(d) of the POCSO Act, any person below the age of 18 is legally recognized as a child.",
        hi: "पॉक्सो अधिनियम की धारा 2(1)(d) के तहत, 18 वर्ष से कम आयु के किसी भी व्यक्ति को कानूनी रूप से बच्चा माना जाता है।",
        te: "పోక్సో చట్టం సెక్షన్ 2(1)(d) ప్రకారం, 18 సంవత్సరాల కంటే తక్కువ వయస్సు ఉన్న ఎవరినైనా బాలలుగా పరిగణిస్తారు.",
        ta: "போக்சோ சட்டத்தின் பிரிவு 2(1)(d)-ன் கீழ், 18 வயதுக்குட்பட்ட எவரும் குழந்தையாகக் கருதப்படுவார்கள்."
      }
    },
    {
      q: {
        en: "Is it mandatory by law for an adult to report suspected child sexual abuse?",
        hi: "क्या किसी वयस्क के लिए संदिग्ध बाल यौन शोषण की रिपोर्ट करना कानूनी रूप से अनिवार्य है?",
        te: "బాలల లైంగిక వేధింపుల అనుమానాన్ని నివేదించడం చట్టప్రకారం తప్పనిసరినా?",
        ta: "குழந்தைகள் மீதான பாலியல் வன்கொடுமை குறித்து புகார் செய்வது சட்டப்படி கட்டாயமா?"
      },
      options: {
        en: ["Yes, for everyone", "No, it is optional", "Only for parents", "Only for teachers"],
        hi: ["हाँ, सभी के लिए", "नहीं, यह वैकल्पिक है", "केवल माता-पिता के लिए", "केवल शिक्षकों के लिए"],
        te: ["అవును, అందరికీ తప్పనిసరి", "కాదు, అది ఐచ్ఛికం", "తల్లిదండ్రులకు మాత్రమే", "టీచర్లకు మాత్రమే"],
        ta: ["ஆம், அனைவருக்கும் கட்டாயம்", "இல்லை, அது விருப்பத்திற்குரியது", "பெற்றோருக்கு மட்டும்", "ஆசிரியர்களுக்கு மட்டும்"]
      },
      correct: 0,
      explanation: {
        en: "Under Section 19 of the POCSO Act, any person who has apprehension or knowledge that a child abuse offence has been committed MUST report it. Failure to report is punishable.",
        hi: "पॉक्सो कानून की धारा 19 के तहत, यदि किसी को बाल शोषण की जानकारी या संदेह है, तो रिपोर्ट करना अनिवार्य है। रिपोर्ट न करना दंडनीय अपराध है।",
        te: "పోక్సో చట్టం సెక్షన్ 19 ప్రకారం, బాలల వేధింపుల గురించి తెలిసిన ఎవరైనా ఖచ్చితంగా నివేదించాలి. నివేదించకపోవడం శిక్షార్హమైన నేరం.",
        ta: "போக்சோ சட்டத்தின் பிரிவு 19-ன் படி, குழந்தைகள் வன்கொடுமை குறித்து அறிந்த எவரும் புகார் செய்வது கட்டாயமாகும். தவறினால் தண்டனை உண்டு."
      }
    },
    {
      q: {
        en: "Can a child victim's name or photo be published in news media under POCSO?",
        hi: "क्या पॉक्सो के तहत समाचार मीडिया में पीड़ित बच्चे का नाम या फोटो प्रकाशित किया जा सकता है?",
        te: "పోక్సో చట్టం ప్రకారం బాధితులైన పిల్లల పేరు లేదా ఫోటోను మీడియా ప్రచురించవచ్చా?",
        ta: "போக்சோ சட்டத்தின் கீழ் பாதிக்கப்பட்ட குழந்தையின் பெயர் அல்லது புகைப்படத்தை ஊடகங்கள் வெளியிடலாமா?"
      },
      options: {
        en: ["Yes, with police permission", "Only with parent consent", "Never, it is strictly prohibited", "Yes, if the crime is serious"],
        hi: ["हाँ, पुलिस की अनुमति से", "केवल माता-पिता की सहमति से", "कभी नहीं, यह पूरी तरह से प्रतिबंधित है", "हाँ, यदि अपराध गंभीर है"],
        te: ["అవును, పోలీసు అనుమతితో", "తల్లిదండ్రుల అంగీకారంతో", "ఎట్టి పరిస్థితుల్లోనూ ప్రచురించకూడదు", "అవును, నేరం తీవ్రమైనదైతే"],
        ta: ["ஆம், போலீஸ் அனுமதியுடன்", "பெற்றோர் அனுமதியுடன் மட்டும்", "ஒருபோதும் கூடாது, முற்றிலும் தடைசெய்யப்பட்டுள்ளது", "ஆம், குற்றம் தீவிரமாக இருந்தால்"]
      },
      correct: 2,
      explanation: {
        en: "Section 23 of the POCSO Act strictly prohibits publishing any information or photo that could identify the child victim.",
        hi: "पॉक्सो अधिनियम की धारा 23 पीड़ित बच्चे की पहचान उजागर करने वाली किसी भी जानकारी या फोटो को प्रकाशित करने पर पूरी तरह रोक लगाती है।",
        te: "పోక్సో చట్టం సెక్షన్ 23 ప్రకారం బాధితులైన పిల్లల గుర్తింపును వెల్లడించే ఎలాంటి సమాచారాన్ని లేదా ఫోటోను మీడియా ప్రచురించకూడదు.",
        ta: "போக்சோ சட்டத்தின் பிரிவு 23, பாதிக்கப்பட்ட குழந்தையின் அடையாளத்தை வெளிப்படுத்தும் எந்தவொரு தகவல் அல்லது புகைப்படத்தை வெளியிட தடை விதிக்கிறது."
      }
    },
    {
      q: {
        en: "Where should the statement of a child victim be recorded by the police?",
        hi: "पुलिस द्वारा पीड़ित बच्चे का बयान कहां दर्ज किया जाना चाहिए?",
        te: "బాధితులైన పిల్లల స్టేట్‌మెంట్‌ను పోలీసులు ఎక్కడ నమోదు చేయాలి?",
        ta: "பாதிக்கப்பட்ட குழந்தையின் வாக்குமூலத்தை போலீசார் எங்கு பதிவு செய்ய வேண்டும்?"
      },
      options: {
        en: ["At the police station", "At the child's home or place of choice", "In a public court room", "At the accused person's house"],
        hi: ["पुलिस स्टेशन में", "बच्चे के घर या उसकी पसंद की जगह पर", "सार्वजनिक अदालत में", "आरोपी के घर पर"],
        te: ["పోలీస్ స్టేషన్‌లో", "పిల్లల ఇంట్లో లేదా వారు కోరుకున్న స్థలంలో", "సరిహద్దు కోర్టులో", "నిందితుడి ఇంట్లో"],
        ta: ["காவல் நிலையத்தில்", "குழந்தையின் வீட்டில் அல்லது அவர்கள் விரும்பும் இடத்தில்", "பொது நீதிமன்றத்தில்", "குற்றம் சாட்டப்பட்டவர் வீட்டில்"]
      },
      correct: 1,
      explanation: {
        en: "The statement of the child must be recorded by a female police officer (not in uniform) at the child's residence or a place of their choice.",
        hi: "बच्चे का बयान महिला पुलिस अधिकारी (बिना वर्दी के) द्वारा बच्चे के घर या उसकी पसंद के स्थान पर दर्ज किया जाना चाहिए।",
        te: "పిల్లల ప్రకటనను మహిళా పోలీస్ అధికారి (యూనిఫాం లేకుండా) పిల్లల ఇంట్లో లేదా వారి అభీష్టం మేరకు సౌకర్యవంతమైన చోట నమోదు చేయాలి.",
        ta: "குழந்தையின் வாக்குமூலத்தை பெண் போலீஸ் அதிகாரி (சீருடை அணியாமல்) குழந்தையின் வீட்டில் அல்லது அவர்கள் விரும்பும் இடத்தில் பதிவு செய்ய வேண்டும்."
      }
    },
    {
      q: {
        en: "Who conducts trials for cases registered under the POCSO Act?",
        hi: "पॉक्सो अधिनियम के तहत दर्ज मामलों की सुनवाई कौन करता है?",
        te: "పోక్సో చట్టం కింద నమోదైన కేసుల విచారణను ఎవరు నిర్వహిస్తారు?",
        ta: "போக்சோ சட்டத்தின் கீழ் பதிவு செய்யப்படும் வழக்குகளை விசாரிப்பது யார்?"
      },
      options: {
        en: ["Local Panchayats", "Special POCSO Courts", "High Courts directly", "Military Courts"],
        hi: ["स्थानीय पंचायत", "विशेष पॉक्सो अदालतें", "सीधे उच्च न्यायालय", "सैन्य अदालतें"],
        te: ["స్థానిక పంచాయతీలు", "ప్రత్యేక పోక్సో కోర్టులు", "నేరుగా హైకోర్టు", "సైనిక కోర్టులు"],
        ta: ["உள்ளூர் பஞ்சாயத்துகள்", "சிறப்பு போக்சோ நீதிமன்றங்கள்", "நேரடியாக உயர் நீதிமன்றம்", "இராணுவ நீதிமன்றங்கள்"]
      },
      correct: 1,
      explanation: {
        en: "POCSO cases are tried in Special Courts set up to complete trials within a child-friendly atmosphere, ideally within one year of the offense.",
        hi: "पॉक्सो मामलों की सुनवाई बच्चों के अनुकूल माहौल में विशेष अदालतों में की जाती है, ताकि मामले का निपटारा अपराध के एक वर्ष के भीतर हो सके।",
        te: "పిల్లలకు అనుకూలమైన వాతావరణంలో ప్రత్యేక పోక్సో కోర్టులు ఈ విచారణను జరిపి, ఏడాది లోపు కేసును పూర్తి చేయడానికి ప్రయత్నిస్తాయి.",
        ta: "குழந்தைகளுக்கு உகந்த சூழலில் அமைக்கப்பட்ட சிறப்பு நீதிமன்றங்களில் போக்சோ வழக்குகள் விசாரிக்கப்பட்டு, ஓராண்டுக்குள் முடிக்கப்பட வேண்டும்."
      }
    }
  ],
  cyber: [
    {
      q: {
        en: "If you receive a QR code on WhatsApp to 'receive money', what should you do?",
        hi: "यदि आपको 'पैसे प्राप्त करने' के लिए व्हाट्सएप पर एक क्यूआर कोड प्राप्त होता है, तो आपको क्या करना चाहिए?",
        te: "డబ్బులు అందుకోవడానికి వాట్సాప్‌లో క్యూఆర్ కోడ్ వస్తే మీరు ఏం చేయాలి?",
        ta: "பணத்தைப் பெற வாட்ஸ்அப்பில் கியூஆர் கோடு வந்தால் நீங்கள் என்ன செய்ய வேண்டும்?"
      },
      options: {
        en: ["Scan it immediately", "Enter your UPI PIN", "Do not scan; UPI PIN is only for sending money", "Forward it to friends"],
        hi: ["तुरंत स्कैन करें", "अपना यूपीआई पिन दर्ज करें", "स्कैन न करें; यूपीआई पिन केवल पैसे भेजने के लिए है", "दोस्तों को फॉरवर्ड करें"],
        te: ["వెంటనే స్కాన్ చేయాలి", "UPI పిన్ నమోదు చేయాలి", "స్కాన్ చేయవద్దు; UPI పిన్ కేవలం డబ్బు పంపడానికే", "స్నేహితులకు పంపాలి"],
        ta: ["உடனே ஸ்கேன் செய்ய வேண்டும்", "UPI PIN-ஐ உள்ளிட வேண்டும்", "ஸ்கேன் செய்யக்கூடாது; PIN பணம் அனுப்ப மட்டுமே", "நண்பர்களுக்கு அனுப்ப வேண்டும்"]
      },
      correct: 2,
      explanation: {
        en: "Scanning a QR code and entering a UPI PIN is only done to send money from your account. You NEVER need to scan or enter a PIN to receive money.",
        hi: "क्यूआर कोड स्कैन करना और यूपीआई पिन दर्ज करना केवल आपके खाते से पैसे भेजने के लिए होता है। पैसे प्राप्त करने के लिए कभी भी पिन की आवश्यकता नहीं होती।",
        te: "క్యూఆర్ కోడ్ స్కాన్ చేయడం మరియు UPI పిన్ నమోదు చేయడం కేవలం మీ ఖాతా నుండి డబ్బు పంపడానికే. డబ్బులు అందుకోవడానికి పిన్ అవసరం లేదు.",
        ta: "கியூஆர் கோடை ஸ்கேன் செய்வதும் UPI PIN-ஐ உள்ளிடுவதும் பணம் அனுப்ப மட்டுமே. பணத்தைப் பெற ஒருபோதும் PIN தேவையில்லை."
      }
    },
    {
      q: {
        en: "You get a text message saying your power connection will be cut tonight unless you call a number. What is this?",
        hi: "आपको एक संदेश मिलता है कि यदि आप एक नंबर पर कॉल नहीं करते हैं, तो आज रात आपका बिजली कनेक्शन काट दिया जाएगा। यह क्या है?",
        te: "కరెంట్ బిల్ కట్టకపోతే ఈ రాత్రికి కనెక్షన్ కట్ చేస్తామంటూ ఒక నంబర్ కి కాల్ చేయమని మెసేజ్ వస్తే అది ఏంటి?",
        ta: "மின்சாரக் கட்டணம் செலுத்தவில்லை என்றால் இணைப்பு துண்டிக்கப்படும் என்று கூறி ஒரு எண்ணை அழைக்கச் சொன்னால் அது என்ன?"
      },
      options: {
        en: ["Official government warning", "Urgent reminder", "Cyber phishing scam", "Free promotion offer"],
        hi: ["आधिकारिक सरकारी चेतावनी", "तत्काल अनुस्मारक", "साइबर फ़िशिंग घोटाला", "मुफ़्त प्रचार प्रस्ताव"],
        te: ["అధికారిక ప్రభుత్వ హెచ్చరిక", "అత్యవసర రిమైండర్", "సైబర్ ఫిషింగ్ మోసం", "ఉచిత ఆఫర్ ప్రకటన"],
        ta: ["அதிகாரப்பூர்வ அரசு எச்சரிக்கை", "அவசர நினைவூட்டல்", "சைபர் ஃபிஷிங் மோசடி", "இலவச விளம்பர சலுகை"]
      },
      correct: 2,
      explanation: {
        en: "This is a common phishing scam. Utilities and banks never threaten immediate disconnection or ask for personal details via random phone numbers.",
        hi: "यह एक आम फ़िशिंग घोटाला है। सरकारी विभाग या बैंक कभी भी तुरंत कनेक्शन काटने की धमकी नहीं देते या अज्ञात नंबरों से व्यक्तिगत विवरण नहीं मांगते।",
        te: "ఇది ఒక సాధారణ ఫిషింగ్ మోసం. ప్రభుత్వ విభాగాల అధికారులు ఎప్పుడూ ఇలాంటి బెదిరింపులకు పాల్పడరు మరియు వ్యక్తిగత వివరాలను అడగరు.",
        ta: "இது ஒரு பொதுவான ஃபிஷிங் மோசடி. மின்வாரியம் அல்லது வங்கிகள் ஒருபோதும் உடனடியாக இணைப்பைத் துண்டிப்பதாக மிரட்ட மாட்டார்கள்."
      }
    },
    {
      q: {
        en: "An online job offer demands ₹500 as registration fee to start working from home. Is this legitimate?",
        hi: "एक ऑनलाइन नौकरी के लिए घर से काम शुरू करने के लिए पंजीकरण शुल्क के रूप में ₹500 की मांग की जाती है। क्या यह वैध है?",
        te: "ఆన్‌లైన్ ఉద్యోగంలో ఇంట్లో కూర్చుని పని చేయడానికి రిజిస్ట్రేషన్ ఫీజు కింద ₹500 కట్టమంటే అది నిజమైనదేనా?",
        ta: "வீட்டில் இருந்தே வேலை செய்ய ஆன்லைனில் ₹500 பதிவுக் கட்டணம் கேட்டால் அது உண்மையானதா?"
      },
      options: {
        en: ["Yes, registration charges are normal", "No, real employers never charge candidates to hire them", "Yes, if it's on Telegram", "Only if they guarantee payment"],
        hi: ["हाँ, पंजीकरण शुल्क सामान्य है", "नहीं, वास्तविक नियोक्ता भर्ती के लिए कभी पैसे नहीं लेते", "हाँ, यदि यह टेलीग्राम पर है", "केवल तभी जब वे भुगतान की गारंटी दें"],
        te: ["అవును, రిజిస్ట్రేషన్ ఫీజు సాధారణం", "కాదు, నిజమైన కంపెనీలు ఉద్యోగాల కోసం డబ్బులు వసూలు చేయవు", "అవును, టెలిగ్రామ్‌లో ఉంటే నమ్మవచ్చు", "వారు గ్యారెంటీ ఇస్తే కట్టవచ్చు"],
        ta: ["ஆம், பதிவுக் கட்டணம் சாதாரணமானது", "இல்லை, உண்மையான நிறுவனங்கள் வேலைக்கு பணம் கேட்பதில்லை", "ஆம், டெலிகிராமில் இருந்தால் நம்பலாம்", "பணம் தருவதாக உறுதியளித்தால் கட்டலாம்"]
      },
      correct: 1,
      explanation: {
        en: "Legitimate companies and employers do not charge candidates job fees, background check fees, or registration charges during recruitment.",
        hi: "वास्तविक कंपनियां या नियोक्ता कभी भी भर्ती के दौरान उम्मीदवारों से पंजीकरण शुल्क, प्रशिक्षण शुल्क या किसी अन्य प्रकार का पैसा नहीं मांगते।",
        te: "నిజమైన కంపెనీలు ఉద్యోగం ఇవ్వడానికి ఎలాంటి ముందస్తు రిజిస్ట్రేషన్ లేదా శిక్షణ ఫీజులు అడగవు.",
        ta: "உண்மையான நிறுவனங்கள் வேலை வழங்குவதற்காக ஒருபோதும் பதிவுக் கட்டணம் அல்லது பயிற்சிக் கட்டணம் கேட்பதில்லை."
      }
    },
    {
      q: {
        en: "Which of the following is a critical action if you are victimized by online financial fraud?",
        hi: "यदि आप ऑनलाइन वित्तीय धोखाधड़ी के शिकार होते हैं, तो निम्नलिखित में से कौन सी महत्वपूर्ण कार्रवाई है?",
        te: "ఆన్‌లైన్ ఆర్థిక మోసానికి గురైతే వెంటనే చేయాల్సిన అతి ముఖ్యమైన పని ఏది?",
        ta: "ஆன்லைன் நிதி மோசடிக்கு ஆளானால் செய்ய வேண்டிய மிக முக்கியமான நடவடிக்கை எது?"
      },
      options: {
        en: ["Wait for bank to notice", "Call 1930 Cyber Helpline immediately", "Delete your bank account", "Post about it on social media"],
        hi: ["बैंक द्वारा ध्यान दिए जाने का इंतजार करें", "तुरंत 1930 साइबर हेल्पलाइन पर कॉल करें", "अपना बैंक खाता हटा दें", "सोशल मीडिया पर इसके बारे में पोस्ट करें"],
        te: ["బ్యాంకు వారే గమనించే వరకు ఆగడం", "వెంటనే 1930 సైబర్ హెల్ప్‌లైన్ నంబర్‌కు కాల్ చేయడం", "మీ బ్యాంక్ ఖాతాను రద్దు చేయడం", "సోషల్ మీడియాలో పోస్ట్ చేయడం"],
        ta: ["வங்கி கவனிக்கும் வரை காத்திருக்க வேண்டும்", "உடனே 1930 சைபர் உதவி எண்ணை அழைக்கவும்", "வங்கி கணக்கை ரத்து செய்ய வேண்டும்", "சமூக ஊடகங்களில் பகிர வேண்டும்"]
      },
      correct: 1,
      explanation: {
        en: "Calling 1930 cyber helpline immediately (within the first 2 hours) allows law enforcement to trace and freeze the stolen funds before the scammer withdraws them.",
        hi: "तुरंत (पहले 2 घंटे के भीतर) 1930 साइबर हेल्पलाइन पर कॉल करने से पुलिस चोरी हुए पैसों को ब्लॉक कर सकती है, जिससे आपकी रकम वापस मिल सकती है।",
        te: "మోసపోయిన వెంటనే 1930 హెల్ప్‌లైన్‌కు కాల్ చేయడం వల్ల సైబర్ క్రైమ్ పోలీసులు ఆ లావాదేవీని నిలిపివేసి మీ డబ్బును కాపాడే అవకాశం ఉంటుంది.",
        ta: "மோசடி நடந்த உடனேயே (முதல் 2 மணி நேரத்திற்குள்) 1930-ஐ அழைத்தால், திருடப்பட்ட பணத்தை முடக்கி மீட்டெடுக்க முடியும்."
      }
    },
    {
      q: {
        en: "What is 'Two-Step Verification' (2FA) and why should you enable it?",
        hi: "'टू-स्टेप वेरिफिकेशन' (2FA) क्या है और आपको इसे क्यों सक्षम करना चाहिए?",
        te: "'టూ-స్టెప్ వెరిఫికేషన్' అంటే ఏమిటి మరియు దానిని ఎందుకు ఆన్ చేయాలి?",
        ta: "'டூ-ஸ்டெப் வெரிஃபிகேஷன்' என்றால் என்ன, அதை ஏன் இயக்க வேண்டும்?"
      },
      options: {
        en: ["Slows down login speed", "An extra layer of security requiring a secondary code", "A method to delete accounts", "An antivirus scanner tool"],
        hi: ["लॉगिन गति को धीमा करता है", "सुरक्षा की एक अतिरिक्त परत जिसके लिए दूसरे कोड की आवश्यकता होती है", "खातों को हटाने की एक विधि", "एक एंटीवायरस स्कैनर टूल"],
        te: ["లాగిన్ వేగాన్ని తగ్గిస్తుంది", "మరో కోడ్ ద్వారా అదనపు రక్షణ కల్పించే విధానం", "ఖాతాను తొలగించే పద్ధతి", "యాంటీవైరస్ స్కానర్ టూల్"],
        ta: ["உள்நுழைவு வேகத்தை குறைக்கும்", "கூடுதல் குறியீடு தேவைப்படும் பாதுகாப்பு அடுக்கு", "கணக்கை நீக்கும் முறை", "வைரஸ் தடுப்பு கருவி"]
      },
      correct: 1,
      explanation: {
        en: "2-Step verification adds a second layer of security (like a mobile code) in addition to your password, making it extremely hard for hackers to access your account.",
        hi: "टू-स्टेप वेरिफिकेशन आपके पासवर्ड के अलावा एक अतिरिक्त सुरक्षा कोड (जैसे आपके फोन पर आने वाला कोड) जोड़ता है, जिससे हैकर्स के लिए आपके खाते में घुसना असंभव हो जाता है।",
        te: "టూ-స్టెప్ వెరిఫికేషన్ అనేది పాస్‌వర్డ్‌తో పాటు మీ మొబైల్‌కు వచ్చే ఒక ప్రత్యేక కోడ్ ద్వారా ఖాతాకు అదనపు భద్రతను కల్పిస్తుంది.",
        ta: "டூ-ஸ்டெப் வெரிஃபிகேஷன் உங்கள் கடவுச்சொல்லுடன் மொபைல் குறியீடு போன்ற கூடுதல் பாதுகாப்பை வழங்குவதால் கணக்கை ஹேக் செய்ய முடியாது."
      }
    }
  ],
  sexed: [
    {
      q: {
        en: "What is defined as the 'Swimsuit Rule' in child body safety?",
        hi: "बाल शारीरिक सुरक्षा में 'स्विमसूट नियम' के रूप में क्या परिभाषित किया गया है?",
        te: "బాలల శరీర భద్రతలో 'స్విమ్‌సూట్ నియమం' అంటే ఏమిటి?",
        ta: "குழந்தைகள் உடல் பாதுகாப்பில் 'நீச்சலுடை விதி' என்பது எதைக் குறிக்கிறது?"
      },
      options: {
        en: ["Wearing swimwear at school", "Areas covered by a swimsuit are private parts", "Rules to enter swimming pools", "Only parents can touch the swimsuit"],
        hi: ["स्कूल में स्विमसूट पहनना", "स्विमसूट से ढके अंग आपके प्राइवेट अंग हैं", "स्विमिंग पूल में प्रवेश के नियम", "केवल माता-पिता ही स्विमसूट छू सकते हैं"],
        te: ["బడిలో స్విమ్‌సూట్ వేసుకోవడం", "స్విమ్‌సూట్ కప్పే భాగాలు ప్రైవేట్ భాగాలు", "స్విమ్మింగ్ పూల్ నియమాలు", "తల్లిదండ్రులు మాత్రమే ముట్టుకోవాలి"],
        ta: ["பள்ளியில் நீச்சலுடை அணிவது", "நீச்சலுடை மறைக்கும் பகுதிகள் தனிப்பட்ட உறுப்புகள்", "நீச்சல் குளத்தில் நுழைவதற்கான விதிகள்", "பெற்றோர் மட்டுமே நீச்சலுடையைத் தொடலாம்"]
      },
      correct: 1,
      explanation: {
        en: "The Swimsuit Rule teaches children that parts of the body covered by a swimsuit are private. No one should look at, touch, or photograph them.",
        hi: "स्विमसूट नियम बच्चों को सिखाता है कि स्विमसूट से ढके हुए अंग निजी हैं। किसी को भी इन्हें देखने, छूने या फोटो खींचने का अधिकार नहीं है।",
        te: "స్విమ్‌సూట్ నియమం పిల్లలకు నేర్పేది ఏంటంటే - స్విమ్‌సూట్ కప్పే భాగాలు వారి రహస్య భాగాలు. వాటిని ఎవరూ తాకకూడదు మరియు చూడకూడదు.",
        ta: "நீச்சலுடை விதி குழந்தைகளுக்கு அவர்களின் நீச்சலுடை மறைக்கும் பகுதிகள் தனிப்பட்டவை என்பதைக் கற்பிக்கிறது. அவற்றை யாரும் தொடவோ பார்க்கவோ கூடாது."
      }
    },
    {
      q: {
        en: "If a touch by an adult makes you feel scared, uncomfortable, or confused, it is a:",
        hi: "यदि किसी वयस्क का स्पर्श आपको डराता, असहज या भ्रमित करता है, तो यह है:",
        te: "ఒక పెద్దవాడు తాకినప్పుడు మీకు భయం, అసౌకర్యం లేదా అయోమయం అనిపిస్తే అది ఏ స్పర్శ?",
        ta: "ஒரு பெரியவரின் தொடுதல் உங்களுக்கு பயம் அல்லது அசௌகரியத்தை ஏற்படுத்தினால் அது:"
      },
      options: {
        en: ["Good touch", "Bad touch", "Normal touch", "Friendly greeting"],
        hi: ["गुड टच", "बैड टच", "सामान्य स्पर्श", "मैत्रीपूर्ण अभिवादन"],
        te: ["మంచి స్పర్శ (Good touch)", "చెడు స్పర్శ (Bad touch)", "సాధారణ స్పర్శ", "స్నేహపూర్వక పలుకరింపు"],
        ta: ["நல்ல தொடுதல்", "பாதுகாப்பற்ற தொடுதல் (Bad touch)", "சாதாரண தொடுதல்", "நட்பான வாழ்த்து"]
      },
      correct: 1,
      explanation: {
        en: "Any touch that makes a child feel uncomfortable, threatened, scared, or if someone asks them to keep it a secret, is a bad touch.",
        hi: "कोई भी स्पर्श जो बच्चे को असहज, भयभीत या भ्रमित महसूस कराए, या यदि कोई उसे गुप्त रखने को कहे, तो वह बैड टच कहलाता है।",
        te: "పిల్లలకు అసౌకర్యం, భయం కలిగించే లేదా ఆ విషయాన్ని రహస్యంగా ఉంచమని చెప్పే ఎలాంటి స్పర్శ అయినా చెడు స్పర్శ కిందకే వస్తుంది.",
        ta: "குழந்தையை அச்சுறுத்தும் அல்லது அசௌகரியப்படுத்தும் எந்தவொரு தொடுதலும் பாதுகாப்பற்ற தொடுதல் ஆகும்."
      }
    },
    {
      q: {
        en: "What are the 3 safety rules children should follow in case of a bad touch?",
        hi: "बैड टच के मामले में बच्चों को किन 3 सुरक्षा नियमों का पालन करना चाहिए?",
        te: "చెడు స్పర్శ ఎదురైతే పిల్లలు పాటించాల్సిన 3 భద్రతా నియమాలు ఏమిటి?",
        ta: "பாதுகாப்பற்ற தொடுதலின் போது குழந்தைகள் பின்பற்ற வேண்டிய 3 பாதுகாப்பு விதிகள் யாவை?"
      },
      options: {
        en: ["Cry, hide, keep quiet", "Say NO, RUN away, TELL a trusted adult", "Fight, argue, call police", "Accept it and do nothing"],
        hi: ["रोएं, छुपें, चुप रहें", "ना कहें, भाग जाएं, किसी भरोसेमंद वयस्क को बताएं", "लड़ें, बहस करें, पुलिस बुलाएं", "स्वीकार करें और कुछ न करें"],
        te: ["ఏడవడం, దాక్కోవడం, నిశ్శబ్దంగా ఉండటం", "వద్దు అని చెప్పాలి, పారిపోవాలి, నమ్మకమైన పెద్దలకు చెప్పాలి", "గొడవ పడటం, పోలీసులను పిలవడం", "ఏమీ చేయకుండా ఊరుకోవడం"],
        ta: ["அழ வேண்டும், மறைய வேண்டும், அமைதியாக இருக்க வேண்டும்", "வேண்டாம் என்று சொல், ஓடிவிடு, நம்பிக்கையான பெரியவரிடம் சொல்", "சண்டை போட வேண்டும், போலீசாரை அழைக்க வேண்டும்", "ஏற்க வேண்டும், ஒன்றும் செய்யக்கூடாது"]
      },
      correct: 1,
      explanation: {
        en: "The standard safety rule: 1. Say 'NO' loudly. 2. 'RUN' away from the threat. 3. 'TELL' a parent, teacher, or trusted adult immediately.",
        hi: "मानक सुरक्षा नियम: 1. जोर से 'ना' कहें। 2. उस स्थान से भाग जाएं। 3. तुरंत माता-पिता, शिक्षक या किसी भरोसेमंद व्यक्ति को बताएं।",
        te: "ప్రాథమిక భద్రతా సూత్రం: 1. గట్టిగా 'వద్దు' అని చెప్పాలి. 2. అక్కడి నుండి పారిపోవాలి. 3. తల్లిదండ్రులు లేదా ఉపాధ్యాయులకు చెప్పాలి.",
        ta: "நிலையான பாதுகாப்பு விதி: 1. சத்தமாக 'வேண்டாம்' என்று சொல். 2. அங்கிருந்து ஓடிவிடு. 3. பெற்றோர் அல்லது ஆசிரியரிடம் சொல்."
      }
    },
    {
      q: {
        en: "What does 'Consent' mean in a healthy relationship?",
        hi: "एक स्वस्थ रिश्ते में 'सहमति' का क्या अर्थ है?",
        te: "ఆరోగ్యకరమైన సంబంధంలో 'అంగీకారం' అంటే ఏమిటి?",
        ta: "ஒரு ஆரோக்கியமான உறவில் 'அனுமதி' என்பது எதைக் குறிக்கிறது?"
      },
      options: {
        en: ["Agreeing because of pressure", "Silence or no answer", "Clear, voluntary, and enthusiastic agreement", "Saying 'maybe'"],
        hi: ["दबाव के कारण सहमत होना", "मौन या कोई उत्तर न देना", "स्पष्ट, स्वैच्छिक और उत्साहपूर्ण समझौता", "शायद कहना"],
        te: ["ఒత్తిడి వల్ల ఒప్పుకోవడం", "మౌనంగా ఉండటం లేదా జవాబు చెప్పకపోవడం", "స్పష్టమైన, స్వచ్ఛందమైన మరియు హృదయపూర్వక అంగీకారం", "బహుశా అని చెప్పడం"],
        ta: ["மிரட்டலுக்கு பயந்து ஒப்புக்கொள்வது", "மௌனம் அல்லது பதிலளிக்காமல் இருப்பது", "தெளிவான, தானாக முன்வந்த உடன்பாடு", "'இருக்கலாம்' என்று சொல்வது"]
      },
      correct: 2,
      explanation: {
        en: "Consent must be mutual, freely given, specific, and can be withdrawn at any time. Silence or peer pressure is not consent.",
        hi: "सहमति आपसी, बिना किसी दबाव के और स्पष्ट होनी चाहिए, और इसे किसी भी समय वापस लिया जा सकता है। मौन रहना या दबाव सहमति नहीं है।",
        te: "అంగీకారం అనేది ఎవరి ఒత్తిడి లేకుండా స్వచ్ఛందంగా ఇచ్చేది. మౌనంగా ఉండటం లేదా ఒత్తిడి చేయడం అంగీకారం కిందకు రాదు.",
        ta: "அனுமதி என்பது இருவரின் முழுமையான சம்மதம் ஆகும். மௌனம் அல்லது மிரட்டல் அனுமதி ஆகாது."
      }
    },
    {
      q: {
        en: "Why is it dangerous to share private personal photos on social media networks?",
        hi: "सोशल मीडिया नेटवर्क पर निजी व्यक्तिगत तस्वीरें साझा करना क्यों खतरनाक है?",
        te: "సోషల్ మీడియాలో వ్యక్తిగత ఫోటోలను పంచుకోవడం ఎందుకు ప్రమాదకరం?",
        ta: "சமூக ஊடகங்களில் தனிப்பட்ட புகைப்படங்களைப் பகிர்வது ஏன் ஆபத்தானது?"
      },
      options: {
        en: ["It uses too much mobile data", "Photos can be downloaded, morphed, or used to blackmail you", "It is illegal to post photos", "The image quality will decrease"],
        hi: ["इसमें बहुत अधिक मोबाइल डेटा खर्च होता है", "तस्वीरें डाउनलोड, मॉर्फ या ब्लैकमेल के लिए इस्तेमाल की जा सकती हैं", "तस्वीरें पोस्ट करना गैरकानूनी है", "छवि की गुणवत्ता कम हो जाएगी"],
        te: ["మొబైల్ డేటా ఎక్కువ ఖర్చవుతుంది", "ఫోటోలను డౌన్‌లోడ్ చేసి, మార్ఫింగ్ లేదా బ్లాక్‌మెయిల్ కోసం వాడవచ్చు", "ఫోటోలు పెట్టడం చట్టవిరుద్ధం", "ఫోటో క్వాలిటీ తగ్గిపోతుంది"],
        ta: ["மொபைல் டேட்டா அதிகம் செலவாகும்", "புகைப்படங்கள் தரவிறக்கம் செய்யப்பட்டு மார்பிங் அல்லது மிரட்டலுக்குப் பயன்படுத்தப்படலாம்", "புகைப்படங்கள் பகிர்வது சட்டவிரோதமானது", "புகைப்படத்தின் தரம் குறைந்துவிடும்"]
      },
      correct: 1,
      explanation: {
        en: "Once uploaded, digital files can be saved, edited, or morphed by bad actors to harass or blackmail the original sender.",
        hi: "एक बार अपलोड होने के बाद, डिजिटल फाइलों को सुरक्षित रूप से सहेजा जा सकता है और दूसरों द्वारा आपको परेशान या ब्लैकमेल करने के लिए इस्तेमाल किया जा सकता है।",
        te: "ఆన్‌లైన్‌లో అప్‌లోడ్ చేసిన ఫోటోలను ఎవరైనా డౌన్‌లోడ్ చేసి మార్ఫింగ్ చేయడానికి లేదా బెదిరింపులకు పాల్పడటానికి ఉపయోగించవచ్చు.",
        ta: "இணையத்தில் பதிவேற்றிய பின், புகைப்படங்கள் தவறான நபர்களால் சேமிக்கப்பட்டு மார்பிங் அல்லது மிரட்டலுக்குப் பயன்படுத்தப்படலாம்."
      }
    }
  ],
  rights: [
    {
      q: {
        en: "Which Article of the Constitution is referred to as the 'Heart and Soul' of the Constitution?",
        hi: "संविधान के किस अनुच्छेद को संविधान का 'हृदय और आत्मा' कहा जाता है?",
        te: "రాజ్యాంగంలోని ఏ ఆర్టికల్‌ను రాజ్యాంగపు 'హృదయం మరియు ఆత్మ' అని పిలుస్తారు?",
        ta: "அரசியலமைப்பின் எந்தப் பிரிவு அதன் 'இதயம் மற்றும் ஆன்மா' என்று அழைக்கப்படுகிறது?"
      },
      options: {
        en: ["Article 14", "Article 19", "Article 21", "Article 32"],
        hi: ["अनुच्छेद 14", "अनुच्छेद 19", "अनुच्छेद 21", "अनुच्छेद 32"],
        te: ["ఆర్టికల్ 14", "ఆర్టికల్ 19", "ఆర్టికల్ 21", "ఆర్టికల్ 32"],
        ta: ["பிரிவு 14", "பிரிவு 19", "பிரிவு 21", "பிரிவு 32"]
      },
      correct: 3,
      explanation: {
        en: "Dr. B.R. Ambedkar called Article 32 (Right to Constitutional Remedies) the heart and soul of the Constitution as it allows citizens to move Supreme Court directly.",
        hi: "डॉ. बी.आर. अंबेडकर ने अनुच्छेद 32 (संवैधानिक उपचारों का अधिकार) को संविधान का हृदय और आत्मा कहा क्योंकि यह नागरिकों को सीधे सुप्रीम कोर्ट जाने का अधिकार देता है।",
        te: "డాక్టర్ బి.ఆర్. అంబేద్కర్ ఆర్టికల్ 32 (పరిహార హక్కు)ను రాజ్యాంగపు హృదయం, ఆత్మగా పేర్కొన్నారు. దీని ద్వారా పౌరులు నేరుగా సుప్రీంకోర్టును ఆశ్రయించవచ్చు.",
        ta: "டாக்டர் பி.ஆர். அம்பேத்கர் பிரிவு 32-ஐ (அரசியலமைப்பு தீர்வுக்கான உரிமை) அதன் இதயம் மற்றும் ஆன்மா என்று அழைத்தார்."
      }
    },
    {
      q: {
        en: "Which article guarantees the Right to Life and Personal Liberty in India?",
        hi: "भारत में कौन सा अनुच्छेद जीवन और व्यक्तिगत स्वतंत्रता के अधिकार की गारंटी देता है?",
        te: "భారతదేశంలో జీవించే హక్కు మరియు వ్యక్తిగత స్వేచ్ఛకు హామీ ఇచ్చే ఆర్టికల్ ఏది?",
        ta: "இந்தியாவில் வாழும் உரிமை மற்றும் தனிநபர் சுதந்திரத்திற்கு உத்தரவாதம் அளிக்கும் பிரிவு எது?"
      },
      options: {
        en: ["Article 14", "Article 19", "Article 21", "Article 24"],
        hi: ["अनुच्छेद 14", "अनुच्छेद 19", "अनुच्छेद 21", "अनुच्छेद 24"],
        te: ["ఆర్టికల్ 14", "ఆర్టికల్ 19", "ఆర్టికల్ 21", "ఆర్టికల్ 24"],
        ta: ["பிரிவு 14", "பிரிவு 19", "பிரிவு 21", "பிரிவு 24"]
      },
      correct: 2,
      explanation: {
        en: "Article 21 guarantees that no person shall be deprived of life or personal liberty except according to procedure established by law.",
        hi: "अनुच्छेद 21 गारंटी देता है कि किसी भी व्यक्ति को कानून द्वारा स्थापित प्रक्रिया के बिना उसके जीवन या व्यक्तिगत स्वतंत्रता से वंचित नहीं किया जाएगा।",
        te: "ఆర్టికల్ 21 ప్రకారం చట్టపరమైన నిబంధనల మేరకు తప్ప ఏ వ్యక్తినీ తన జీవించే హక్కు మరియు వ్యక్తిగత స్వేచ్ఛ నుండి వంచితులను చేయకూడదు.",
        ta: "பிரிவு 21, சட்டப்படி அமைக்கப்பட்ட வழிமுறைகளின்படி தவிர வேறு எவருக்கும் வாழும் உரிமை மற்றும் தனிநபர் சுதந்திரம் பறிக்கப்படக்கூடாது என்று கூறுகிறது."
      }
    },
    {
      q: {
        en: "What does a 'Secular' state mean in the context of the Indian Constitution?",
        hi: "भारतीय संविधान के संदर्भ में 'पंथनिरपेक्ष' (Secular) राज्य का क्या अर्थ है?",
        te: "భారత రాజ్యాంగం ప్రకారం 'లౌకిక' (Secular) రాజ్యం అంటే ఏమిటి?",
        ta: "இந்திய அரசியலமைப்பின் படி 'மதச்சார்பற்ற' (Secular) நாடு என்றால் என்ன?"
      },
      options: {
        en: ["The state has its own official religion", "All religions are treated equally by the state", "No religion is allowed in public", "Only majority religions have rights"],
        hi: ["राज्य का अपना आधिकारिक धर्म है", "राज्य द्वारा सभी धर्मों को समान माना जाता है", "सार्वजनिक रूप से किसी भी धर्म की अनुमति नहीं है", "केवल बहुसंख्यक धर्मों को अधिकार हैं"],
        te: ["రాజ్యానికి ఒక అధికారిక మతం ఉంటుంది", "రాజ్యం అన్ని మతాలను సమానంగా గౌరవిస్తుంది", "ప్రజా బాహుళ్యంలో ఏ మతానికీ అనుమతి లేదు", "కేవలం అధిక సంఖ్యాకుల మతానికే హక్కులుంటాయి"],
        ta: ["நாட்டிற்கு அதிகாரப்பூர்வ மதம் உள்ளது", "அனைத்து மதங்களும் அரசால் சமமாக நடத்தப்படுகின்றன", "பொதுவெளியில் எந்த மதமும் அனுமதிக்கப்படுவதில்லை", "பெரும்பான்மை மதங்களுக்கு மட்டுமே உரிமைகள் உள்ளன"]
      },
      correct: 1,
      explanation: {
        en: "A secular state means that the Government does not favor or establish any official religion, and respects all religions equally.",
        hi: "पंथनिरपेक्ष राज्य का अर्थ है कि सरकार किसी भी आधिकारिक धर्म को बढ़ावा नहीं देती है, और सभी धर्मों का समान रूप से सम्मान करती है।",
        te: "లౌకిక రాజ్యం అనగా ప్రభుత్వం ఏ ఒక్క మతాన్నీ అధికారిక మతంగా ప్రకటించకుండా, అన్ని మతాలను సమానంగా గౌరవించడం.",
        ta: "மதச்சார்பற்ற நாடு என்பது அரசு எந்தவொரு மதத்தையும் அதிகாரப்பூர்வ மதமாக அறிவிக்காமல், அனைத்து மதங்களையும் சமமாக மதிப்பதாகும்."
      }
    },
    {
      q: {
        en: "Under which fundamental right are child labor and human trafficking strictly banned?",
        hi: "किस मौलिक अधिकार के तहत बाल श्रम और मानव तस्करी पर पूरी तरह से प्रतिबंध लगा दिया गया है?",
        te: "ఏ ప్రాథమిక హక్కు ప్రకారం బాలకార్మిక వ్యవస్థ మరియు మనుషుల అక్రమ రవాణా నిషేధించబడ్డాయి?",
        ta: "எந்த அடிப்படை உரிமையின் கீழ் குழந்தை தொழிலாளர் முறையும் ஆள் கடத்தலும் தடை செய்யப்பட்டுள்ளன?"
      },
      options: {
        en: ["Right to Equality", "Right against Exploitation", "Right to Freedom of Religion", "Cultural and Educational Rights"],
        hi: ["समानता का अधिकार", "शोषण के विरुद्ध अधिकार", "धार्मिक स्वतंत्रता का अधिकार", "सांस्कृतिक और शैक्षिक अधिकार"],
        te: ["సమానత్వ హక్కు", "దోపిడీకి వ్యతిరేక హక్కు", "మత స్వాతంత్ర్య హక్కు", "సాంస్కృతిక మరియు విద్యా హక్కు"],
        ta: ["சமத்துவ உரிமை", "சுரண்டலுக்கு எதிரான உரிமை", "மத சுதந்திர உரிமை", "கல்வி மற்றும் கலாச்சார உரிமை"]
      },
      correct: 1,
      explanation: {
        en: "Articles 23 and 24 (Right against Exploitation) ban forced labor, human trafficking, and employment of children under 14 in hazardous conditions.",
        hi: "अनुच्छेद 23 और 24 (शोषण के विरुद्ध अधिकार) जबरन श्रम, मानव तस्करी और 14 वर्ष से कम उम्र के बच्चों को खतरनाक परिस्थितियों में काम पर लगाने पर प्रतिबंध लगाते हैं।",
        te: "ఆర్టికల్స్ 23 మరియు 24 (దోపిడీకి వ్యతిరేక హక్కు) వెట్టిచాకిరి, మనుషుల రవాణా మరియు 14 ఏళ్ల లోపు బాలకార్మికులను పనుల్లో పెట్టడాన్ని నిషేధిస్తాయి.",
        ta: "பிரிவுகள் 23 மற்றும் 24 (சுரண்டலுக்கு எதிரான உரிமை) கட்டாய உழைப்பு, ஆள் கடத்தல் மற்றும் குழந்தை தொழிலாளர் முறையைத் தடை செய்கின்றன."
      }
    },
    {
      q: {
        en: "Is safeguarding public property and avoiding violence a fundamental duty of citizens?",
        hi: "क्या सार्वजनिक संपत्ति की रक्षा करना और हिंसा से दूर रहना नागरिकों का मौलिक कर्तव्य है?",
        te: "ప్రభుత్వ ఆస్తులను రక్షించడం, హింసను విడనాడటం పౌరుల ప్రాథమిక విధియా?",
        ta: "பொதுச் சொத்துக்களைப் பாதுகாப்பதும் வன்முறையைக் கைவிடுவதும் குடிமகனின் அடிப்படை கடமையா?"
      },
      options: {
        en: ["No, it is optional", "Yes, under Article 51A", "Only for government employees", "Only during emergencies"],
        hi: ["नहीं, यह वैकल्पिक है", "हाँ, अनुच्छेद 51ए के तहत", "केवल सरकारी कर्मचारियों के लिए", "केवल आपातकाल के दौरान"],
        te: ["కాదు, అది ఐచ్ఛికం", "అవును, ఆర్టికల్ 51A ప్రకారం తప్పనిసరి", "కేవలం ప్రభుత్వ ఉద్యోగులకే", "కేవలం అత్యవసర సమయాల్లోనే"],
        ta: ["இல்லை, அது விருப்பத்திற்குரியது", "ஆம், பிரிவு 51A-ன் கீழ் கடமையாகும்", "அரசு ஊழியர்களுக்கு மட்டுமே", "அவசரகாலத்தில் மட்டுமே"]
      },
      correct: 1,
      explanation: {
        en: "Article 51A(i) explicitly states that it is the duty of every citizen of India to safeguard public property and to abjure violence.",
        hi: "अनुच्छेद 51ए(i) स्पष्ट रूप से कहता है कि सार्वजनिक संपत्ति की रक्षा करना और हिंसा से दूर रहना भारत के प्रत्येक नागरिक का कर्तव्य है।",
        te: "ఆర్టికల్ 51A(i) ప్రకారం ప్రభుత్వ ఆస్తులను సంరక్షించడం మరియు హింసకు దూరంగా ఉండటం భారతదేశ పౌరులందరి విధి.",
        ta: "பிரிவு 51A(i) பொதுச் சொத்துக்களைப் பாதுகாப்பதும் வன்முறையைக் கைவிடுவதும் ஒவ்வொரு இந்திய குடிமகனின் கடமை என்று கூறுகிறது."
      }
    }
  ]
};

// APPLICATION STATE
let currentLanguage = localStorage.getItem("aware-et-lang") || "en";
let currentTab = "home";
let visitedPages = JSON.parse(localStorage.getItem("aware-et-visited")) || { home: true };
let quizState = {
  activeDomain: null,
  currentQIndex: 0,
  score: 0,
  selectedAnswer: null,
  isAnswered: false,
  wrongAnswersCount: {}
};

// AUDIO CONTEXT ALARM ENGINE
let audioCtx = null;
let alarmOsc1 = null;
let alarmOsc2 = null;
let alarmGain = null;
let isAlarmPlaying = false;

// INITIALIZE APP ON LOAD
document.addEventListener("DOMContentLoaded", () => {
  // Sync Language selector
  document.getElementById("lang-select").value = currentLanguage;
  
  // Set active class on nav on load
  navigateToTab("home");
  updateLanguageDOM();
  updateProgressTracker();
  
  // Initialize Chatbot Welcome
  initializeChatbotWelcome();
});

// ROUTING: SWITCH TABS
function navigateToTab(tabId) {
  currentTab = tabId;
  
  // Update visited pages state
  visitedPages[tabId] = true;
  localStorage.setItem("aware-et-visited", JSON.stringify(visitedPages));
  
  // Hide all panels
  const panels = document.querySelectorAll(".spa-tab-panel");
  panels.forEach(panel => {
    panel.style.display = "none";
  });
  
  // Show selected panel
  const activePanel = document.getElementById(`tab-${tabId}`);
  if (activePanel) {
    if (tabId === "quiz" && !quizState.activeDomain) {
      document.getElementById("quiz-selection-view").style.display = "block";
      document.getElementById("quiz-active-view").style.display = "none";
    }
    activePanel.style.display = "block";
  }
  
  // Update desktop navigation active class
  const desktopButtons = document.querySelectorAll("#desktop-nav .nav-tab");
  desktopButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("onclick").includes(`'${tabId}'`)) {
      btn.classList.add("active");
    }
  });

  // Close mobile drawer if open
  document.getElementById("mobile-drawer").style.display = "none";
  
  // Update learning metrics UI
  updateProgressTracker();
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// TOGGLE MOBILE DRAWER
function toggleMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  if (drawer.style.display === "flex") {
    drawer.style.display = "none";
  } else {
    drawer.style.display = "flex";
  }
}

// MULTI-LANGUAGE ENGINE
function changeLanguage(langCode) {
  currentLanguage = langCode;
  localStorage.setItem("aware-et-lang", langCode);
  
  // Update the dropdown just in case
  document.getElementById("lang-select").value = langCode;
  
  updateLanguageDOM();
  
  // If quiz is running, reload the current question in the new language
  if (quizState.activeDomain) {
    renderQuizQuestion();
  }

  // Reload Chatbot Welcome bubble in new language
  initializeChatbotWelcome();
}

function updateLanguageDOM() {
  const strings = TRANSLATIONS[currentLanguage] || TRANSLATIONS["en"];
  
  // Update regular translatable elements
  const translatableElements = document.querySelectorAll("[data-i18n]");
  translatableElements.forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (strings[key]) {
      // Use innerHTML if string has strong/html formatting, textContent otherwise
      if (strings[key].includes("<strong") || strings[key].includes("<strong>") || strings[key].includes("<br>")) {
        el.innerHTML = strings[key];
      } else {
        el.textContent = strings[key];
      }
    }
  });
  
  // Update placeholders
  const placeholderElements = document.querySelectorAll("[data-i18n-placeholder]");
  placeholderElements.forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (strings[key]) {
      el.setAttribute("placeholder", strings[key]);
    }
  });
}

// DIAL EMERGENCY CALL (MOCKED & REAL DIAL TRIGGER)
function dialNumber(num) {
  window.location.href = `tel:${num}`;
}

// SOS PANIC SYSTEM
function openSosModal() {
  document.getElementById("sos-modal").style.display = "flex";
}

function closeSosModal() {
  document.getElementById("sos-modal").style.display = "none";
}

// Synthesize offline siren waves
function toggleEmergencyAlarm() {
  const btn = document.getElementById("sos-alarm-btn");
  const btnText = document.getElementById("sos-alarm-text");
  
  if (isAlarmPlaying) {
    // STOP ALARM
    if (alarmOsc1) alarmOsc1.stop();
    if (alarmOsc2) alarmOsc2.stop();
    isAlarmPlaying = false;
    btn.classList.remove("playing");
    btnText.textContent = TRANSLATIONS[currentLanguage]["sosAlertLabel"] || "Trigger Audio Alarm Sound";
  } else {
    // START ALARM
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      alarmGain = audioCtx.createGain();
      alarmGain.gain.setValueAtTime(0.5, audioCtx.currentTime);
      
      alarmOsc1 = audioCtx.createOscillator();
      alarmOsc1.type = 'sawtooth';
      alarmOsc1.frequency.setValueAtTime(800, audioCtx.currentTime);
      
      alarmOsc2 = audioCtx.createOscillator();
      alarmOsc2.type = 'sine';
      alarmOsc2.frequency.setValueAtTime(5, audioCtx.currentTime); // LFO
      
      // Frequency Modulation Siren oscillation
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(300, audioCtx.currentTime); // Amplitude of oscillation
      
      alarmOsc2.connect(lfoGain);
      lfoGain.connect(alarmOsc1.frequency);
      
      alarmOsc1.connect(alarmGain);
      alarmGain.connect(audioCtx.destination);
      
      alarmOsc1.start();
      alarmOsc2.start();
      
      isAlarmPlaying = true;
      btn.classList.add("playing");
      btnText.textContent = TRANSLATIONS[currentLanguage]["sosAlertStop"] || "Stop Audio Alarm";
    } catch (e) {
      console.error("Audio Context failed to load. Autoplay might be blocked.", e);
      alert("Please click or interact with the screen first to grant sound permission.");
    }
  }
}

// SEARCH BAR LOGIC
function executeMainSearch() {
  const searchInput = document.getElementById("main-search-input");
  const query = searchInput.value.trim();
  
  if (!query) return;
  
  // Open chatbot panel automatically and submit query
  const chatWidget = document.getElementById("chat-widget");
  chatWidget.style.display = "flex";
  
  // Prepopulate input and trigger send
  const chatInput = document.getElementById("chat-user-input");
  chatInput.value = query;
  sendChatMessage();
  
  // Reset search input
  searchInput.value = "";
}

// QUIZ SYSTEM CODE
function startTopicQuiz(domainId) {
  quizState.activeDomain = domainId;
  quizState.currentQIndex = 0;
  quizState.score = 0;
  quizState.selectedAnswer = null;
  quizState.isAnswered = false;
  quizState.wrongAnswersCount[domainId] = 0;
  
  // Switch to quiz tab
  navigateToTab("quiz");
  
  // Toggle Views
  document.getElementById("quiz-selection-view").style.display = "none";
  document.getElementById("quiz-active-view").style.display = "grid";
  
  // Set Title
  const domainTitles = {
    pocso: TRANSLATIONS[currentLanguage]["navPocso"] || "POCSO Laws",
    cyber: TRANSLATIONS[currentLanguage]["navCyber"] || "Cyber Safety",
    sexed: TRANSLATIONS[currentLanguage]["navSexEd"] || "Body Safety",
    rights: TRANSLATIONS[currentLanguage]["navRights"] || "Citizen Rights"
  };
  document.getElementById("quiz-domain-title").textContent = domainTitles[domainId];
  
  renderQuizQuestion();
  updateRecommendationsList();
}

function renderQuizQuestion() {
  const domainQuestions = QUIZ_QUESTIONS[quizState.activeDomain];
  if (!domainQuestions || quizState.currentQIndex >= domainQuestions.length) {
    finishQuiz();
    return;
  }
  
  const questionObj = domainQuestions[quizState.currentQIndex];
  
  // Reset UI elements
  document.getElementById("quiz-question-counter").innerHTML = `<span data-i18n="quizQCounter">${TRANSLATIONS[currentLanguage]["quizQCounter"] || "Question"}</span> ${quizState.currentQIndex + 1} / ${domainQuestions.length}`;
  document.getElementById("quiz-question-text").textContent = questionObj.q[currentLanguage] || questionObj.q["en"];
  
  const optionsBox = document.getElementById("quiz-options-container");
  optionsBox.innerHTML = "";
  
  const options = questionObj.options[currentLanguage] || questionObj.options["en"];
  options.forEach((optionText, idx) => {
    const optionDiv = document.createElement("div");
    optionDiv.className = "quiz-option";
    optionDiv.setAttribute("onclick", `selectQuizOption(${idx})`);
    optionDiv.id = `opt-${idx}`;
    optionDiv.innerHTML = `
      <input type="radio" name="quiz-options" value="${idx}" id="radio-${idx}">
      <label for="radio-${idx}" style="cursor: pointer; width: 100%;">${optionText}</label>
    `;
    optionsBox.appendChild(optionDiv);
  });
  
  // Hide feedback box
  const feedbackBox = document.getElementById("quiz-feedback-box");
  feedbackBox.style.display = "none";
  
  // Reset Action Button
  const actionBtn = document.getElementById("quiz-action-btn");
  actionBtn.textContent = TRANSLATIONS[currentLanguage]["submitAnswer"] || "Submit Answer";
  actionBtn.setAttribute("onclick", "submitActiveAnswer()");
  
  quizState.selectedAnswer = null;
  quizState.isAnswered = false;
}

function selectQuizOption(index) {
  if (quizState.isAnswered) return;
  
  quizState.selectedAnswer = index;
  
  // Reset selections styles
  const options = document.querySelectorAll(".quiz-option");
  options.forEach(opt => opt.classList.remove("selected"));
  
  const selectedOpt = document.getElementById(`opt-${index}`);
  if (selectedOpt) {
    selectedOpt.classList.add("selected");
    document.getElementById(`radio-${index}`).checked = true;
  }
}

function submitActiveAnswer() {
  if (quizState.selectedAnswer === null) {
    alert("Please select an answer option.");
    return;
  }
  
  const domainQuestions = QUIZ_QUESTIONS[quizState.activeDomain];
  const questionObj = domainQuestions[quizState.currentQIndex];
  const isCorrect = (quizState.selectedAnswer === questionObj.correct);
  
  quizState.isAnswered = true;
  
  // Highlight Options
  const selectedOpt = document.getElementById(`opt-${quizState.selectedAnswer}`);
  const correctOpt = document.getElementById(`opt-${questionObj.correct}`);
  
  if (isCorrect) {
    quizState.score += 1;
    if (selectedOpt) selectedOpt.classList.add("correct");
  } else {
    quizState.wrongAnswersCount[quizState.activeDomain] += 1;
    if (selectedOpt) selectedOpt.classList.add("incorrect");
    if (correctOpt) correctOpt.classList.add("correct");
  }
  
  // Show Explanation Feedback Box
  const feedbackBox = document.getElementById("quiz-feedback-box");
  feedbackBox.className = isCorrect ? "quiz-feedback success" : "quiz-feedback error";
  
  const heading = isCorrect ? 
    (TRANSLATIONS[currentLanguage]["quizCorrect"] || "Correct!") : 
    (TRANSLATIONS[currentLanguage]["quizIncorrect"] || "Incorrect.");
    
  const expLabel = TRANSLATIONS[currentLanguage]["quizExplanation"] || "Why? ";
  const explanation = questionObj.explanation[currentLanguage] || questionObj.explanation["en"];
  
  feedbackBox.innerHTML = `<strong>${heading}</strong><br>${expLabel}${explanation}`;
  feedbackBox.style.display = "block";
  
  // Toggle Action Button to "Next"
  const actionBtn = document.getElementById("quiz-action-btn");
  actionBtn.textContent = TRANSLATIONS[currentLanguage]["nextQuestion"] || "Next Question";
  actionBtn.setAttribute("onclick", "proceedToNextQuestion()");
}

function proceedToNextQuestion() {
  quizState.currentQIndex += 1;
  renderQuizQuestion();
}

function finishQuiz() {
  // Save results in local storage
  const key = `score-${quizState.activeDomain}`;
  localStorage.setItem(key, quizState.score);
  
  // Render finished summary in Quiz view
  const optionsBox = document.getElementById("quiz-options-container");
  optionsBox.innerHTML = "";
  
  const domainQuestions = QUIZ_QUESTIONS[quizState.activeDomain];
  const scorePct = Math.round((quizState.score / domainQuestions.length) * 100);
  
  document.getElementById("quiz-question-counter").innerHTML = "Quiz Finished!";
  
  // Performance assessment and customized recommendation
  let rating = "";
  if (scorePct === 100) rating = "Excellent! You have clear knowledge.";
  else if (scorePct >= 80) rating = "Great Job! Just a few concepts to polish.";
  else rating = "We recommend reviewing the legal guidelines and safety lists to improve.";
  
  document.getElementById("quiz-question-text").innerHTML = `
    <div style="text-align: center; padding: 1.5rem 0;">
      <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem;" class="text-blue">
        ${TRANSLATIONS[currentLanguage]["quizScoreLabel"] || "Your Score"}: ${quizState.score} / ${domainQuestions.length}
      </h3>
      <p style="font-weight: 600; margin-bottom: 1.5rem;">${rating}</p>
      
      <div class="flag-strip" style="margin: 0 auto 1.5rem auto; width: 120px;">
        <div class="flag-orange"></div>
        <div class="flag-white"></div>
        <div class="flag-green"></div>
      </div>
    </div>
  `;
  
  // Hide feedback box
  document.getElementById("quiz-feedback-box").style.display = "none";
  
  // Reset Action Button to Restart
  const actionBtn = document.getElementById("quiz-action-btn");
  actionBtn.textContent = TRANSLATIONS[currentLanguage]["retryQuiz"] || "Restart Quiz";
  actionBtn.setAttribute("onclick", `startTopicQuiz('${quizState.activeDomain}')`);
  
  // Reset State variables
  quizState.activeDomain = null;
  
  // Sync global stats tracker
  updateProgressTracker();
  updateRecommendationsList();
  updateTopicListScores();
}

function updateTopicListScores() {
  const domains = ["pocso", "cyber", "sexed", "rights"];
  domains.forEach(d => {
    const scoreVal = localStorage.getItem(`score-${d}`);
    const scoreTextEl = document.getElementById(`score-${d}`);
    if (scoreTextEl) {
      if (scoreVal !== null) {
        scoreTextEl.textContent = `Last Score: ${scoreVal} / 5`;
      } else {
        scoreTextEl.textContent = "Status: Not Attempted";
      }
    }
  });
}

// RECOMMENDATIONS ENGINE
function updateRecommendationsList() {
  const recBox = document.getElementById("quiz-rec-list");
  recBox.innerHTML = "";
  
  let recsHTML = "";
  const domains = ["pocso", "cyber", "sexed", "rights"];
  let hasRecs = false;
  
  domains.forEach(d => {
    const score = localStorage.getItem(`score-${d}`);
    if (score !== null && parseInt(score) < 5) {
      hasRecs = true;
      const domainNames = {
        pocso: { title: "POCSO Rules", tab: "pocso" },
        cyber: { title: "Cyber Safety Scams", tab: "cyber" },
        sexed: { title: "Good vs. Bad Touch", tab: "sexed" },
        rights: { title: "Citizen Rights", tab: "rights" }
      };
      
      recsHTML += `
        <div class="rec-card">
          <span>Focus on: <strong>${domainNames[d].title}</strong> (Score: ${score}/5)</span>
          <button onclick="navigateToTab('${domainNames[d].tab}')">Read →</button>
        </div>
      `;
    }
  });
  
  if (hasRecs) {
    recBox.innerHTML = recsHTML;
  } else {
    // Default recommendations
    recBox.innerHTML = `
      <div class="rec-card" style="border-left-color: var(--primary-green);">
        <span>Check your rights: <strong>Fundamental Duties</strong></span>
        <button onclick="navigateToTab('rights')">Read →</button>
      </div>
      <div class="rec-card" style="border-left-color: var(--primary-blue);">
        <span>Practice digital safety: <strong>Cyber Checklist</strong></span>
        <button onclick="navigateToTab('cyber')">Read →</button>
      </div>
    `;
  }
}

// LEARNING STATS TRACKER
function updateProgressTracker() {
  // Count visited pages
  const totalTabs = 5; // pocso, cyber, sexed, rights, helpline
  let visitedCount = 0;
  const list = ["pocso", "cyber", "sexed", "rights", "helpline"];
  list.forEach(tab => {
    if (visitedPages[tab]) visitedCount += 1;
  });
  
  const progressModules = document.getElementById("progress-modules");
  if (progressModules) {
    progressModules.textContent = `${visitedCount} / ${totalTabs}`;
  }
  
  // Calculate Average score
  let totalScore = 0;
  let attempts = 0;
  list.forEach(tab => {
    const val = localStorage.getItem(`score-${tab}`);
    if (val !== null) {
      totalScore += parseInt(val);
      attempts += 1;
    }
  });
  
  const avgScorePct = attempts > 0 ? Math.round(((totalScore) / (attempts * 5)) * 100) : null;
  const progressScore = document.getElementById("progress-score");
  if (progressScore) {
    progressScore.textContent = avgScorePct !== null ? `${avgScorePct}%` : "N/A";
  }
  
  updateTopicListScores();
}

// OFFLINE CHATBOT INTERFACE
function toggleChatPanel() {
  const panel = document.getElementById("chat-widget");
  const openBtn = document.getElementById("chat-open-btn");
  
  if (panel.style.display === "flex") {
    panel.style.display = "none";
    openBtn.style.display = "flex";
  } else {
    panel.style.display = "flex";
    openBtn.style.display = "none";
    
    // Auto scroll chat box
    const box = document.getElementById("chat-messages-box");
    box.scrollTop = box.scrollHeight;
  }
}

function initializeChatbotWelcome() {
  const welcomeMsg = document.getElementById("chat-bot-welcome-msg");
  if (welcomeMsg) {
    welcomeMsg.innerHTML = TRANSLATIONS[currentLanguage]["chatWelcome"] || "Namaste! Ask me anything about safety laws, digital frauds, body safety, or helplines...";
  }
}

function handleChatKeyPress(e) {
  if (e.key === "Enter") {
    sendChatMessage();
  }
}

function sendChatMessage() {
  const inputEl = document.getElementById("chat-user-input");
  const message = inputEl.value.trim();
  
  if (!message) return;
  
  // Append User message bubble
  appendChatBubble(message, "user");
  inputEl.value = "";
  
  // Retrieve Bot response
  setTimeout(() => {
    const response = getChatbotResponse(message, currentLanguage);
    if (response) {
      appendChatBubble(response.text, "bot", response.links);
      
      // If there are specific suggestions in the response (e.g. on fallback), render suggestion chips
      if (response.suggestions) {
        renderSuggestionChips(response.suggestions);
      }
    }
  }, 400);
}

function appendChatBubble(text, sender, links = null) {
  const box = document.getElementById("chat-messages-box");
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${sender}`;
  bubble.innerHTML = text;
  
  // Append link buttons if chatbot suggested pages
  if (links) {
    links.forEach(link => {
      const linkBtn = document.createElement("button");
      linkBtn.className = "chat-link-btn";
      linkBtn.innerHTML = `${link.label} →`;
      linkBtn.onclick = () => {
        navigateToTab(link.tab);
        toggleChatPanel();
      };
      bubble.appendChild(linkBtn);
    });
  }
  
  box.appendChild(bubble);
  box.scrollTop = box.scrollHeight;
}

function renderSuggestionChips(suggestions) {
  const box = document.getElementById("chat-suggestions-box");
  box.innerHTML = "";
  
  suggestions.forEach((sugText, idx) => {
    const chip = document.createElement("button");
    chip.className = "chat-suggestion-chip";
    chip.textContent = sugText;
    chip.onclick = () => handleSuggestionClick(sugText);
    box.appendChild(chip);
  });
}

function handleSuggestionClick(suggestionText) {
  const inputEl = document.getElementById("chat-user-input");
  inputEl.value = suggestionText;
  sendChatMessage();
}
