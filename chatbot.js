const CHATBOT_KNOWLEDGE = {
  pocso: {
    keywords: {
      en: ["pocso", "child protection", "abuse", "harassment", "child rights", "reporting", "ncpcr", "special court", "section 19", "mandatory reporting", "confidentiality"],
      hi: ["पॉक्सो", "बाल संरक्षण", "दुर्व्यवहार", "उत्पीड़न", "बाल अधिकार", "रिपोर्ट", "विशेष अदालत", "गोपनीयता", "धारा 19"],
      te: ["పోక్సో", "బాలల రక్షణ", "లైంగిక వేధింపులు", "బాలల హక్కులు", "రిపోర్టింగ్", "గోప్యత", "సెక్షన్ 19", "కోర్టు"],
      ta: ["போக்சோ", "குழந்தை பாதுகாப்பு", "துன்புறுத்தல்", "புகார்", "உரிமைகள்", "பிரிவு 19", "ரகசியம்", "நீதிமன்றம்"]
    },
    responses: {
      en: {
        text: "The POCSO Act (2012) protects children under 18 from sexual exploitation. Key points: 1) Reporting suspected abuse is mandatory for all adults under Section 19. 2) The child's identity must remain strictly confidential. 3) Trials are held in special child-friendly courts.",
        linkText: "Read POCSO Law Guidelines",
        tab: "pocso"
      },
      hi: {
        text: "पॉक्सो अधिनियम (2012) 18 वर्ष से कम उम्र के बच्चों को यौन शोषण से बचाता है। मुख्य बिंदु: 1) धारा 19 के तहत सभी वयस्कों के लिए रिपोर्ट करना अनिवार्य है। 2) बच्चे की पहचान पूरी तरह गोपनीय रहनी चाहिए। 3) सुनवाई बच्चों के अनुकूल विशेष अदालतों में होती है।",
        linkText: "पॉक्सो कानून दिशानिर्देश पढ़ें",
        tab: "pocso"
      },
      te: {
        text: "పోక్సో చట్టం (2012) 18 ఏళ్ల లోపు పిల్లలను లైంగిక వేధింపుల నుండి రక్షిస్తుంది. ముఖ్య విషయాలు: 1) సెక్షన్ 19 ప్రకారం పిల్లలపై జరిగే అన్యాయాన్ని నివేదించడం అందరి బాధ్యత. 2) బాధితుల వివరాలు రహస్యంగా ఉంచాలి. 3) విచారణ ప్రత్యేక కోర్టులలో జరుగుతుంది.",
        linkText: "పోక్సో చట్ట మార్గదర్శకాలు చదవండి",
        tab: "pocso"
      },
      ta: {
        text: "போக்சோ சட்டம் (2012) 18 வயதுக்குட்பட்ட குழந்தைகளைப் பாலியல் சுரண்டலில் இருந்து பாதுகாக்கிறது. முக்கிய அம்சங்கள்: 1) பிரிவு 19-ன் கீழ் புகார் செய்வது கட்டாயமாகும். 2) குழந்தையின் அடையாளம் ரகசியமாக வைக்கப்பட வேண்டும். 3) சிறப்பு நீதிமன்றங்களில் விசாரணை நடைபெறும்.",
        linkText: "போக்சோ சட்ட வழிகாட்டுதல்களைப் படியுங்கள்",
        tab: "pocso"
      }
    }
  },
  cyber_otp: {
    keywords: {
      en: ["otp", "pin", "scam", "upi", "qr code", "fraud", "bank card", "blocked", "money fraud"],
      hi: ["ओटीपी", "पिन", "स्कैम", "यूपीआई", "क्यूआर कोड", "धोखाधड़ी", "बैंक कार्ड", "पैसे ठगी"],
      te: ["ఓటిపి", "పిన్", "మోసం", "యుపిఐ", "క్యూఆర్ కోడ్", "బ్యాంక్ కార్డు", "డబ్బులు పోయాయి"],
      ta: ["ஓடிபி", "பின்", "மோசடி", "யுபிஐ", "கியூஆர் கோடு", "வங்கி கார்டு", "பண மோசடி"]
    },
    responses: {
      en: {
        text: "<strong>Crucial Safety Rule:</strong> Never share your OTP (One Time Password) or enter your UPI PIN to receive money. Entering your PIN is only required to SEND/DEBIT money, never to receive it! Scammers often pretend to be bank officers calling about a blocked card to steal your OTP.",
        linkText: "Review Cyber Safety Checklist",
        tab: "cyber"
      },
      hi: {
        text: "<strong>महत्वपूर्ण सुरक्षा नियम:</strong> पैसे प्राप्त करने के लिए कभी भी अपना ओटीपी (OTP) साझा न करें और न ही यूपीआई पिन (UPI PIN) दर्ज करें। पिन दर्ज करना केवल पैसे भेजने के लिए होता है, प्राप्त करने के लिए नहीं! धोखेबाज अक्सर कार्ड ब्लॉक होने का झांसा देकर कॉल करते हैं।",
        linkText: "साइबर सुरक्षा चेकलिस्ट देखें",
        tab: "cyber"
      },
      te: {
        text: "<strong>కీలక భద్రతా నియమం:</strong> డబ్బులు అందుకోవడానికి ఎప్పుడూ OTP చెప్పవద్దు లేదా UPI PIN నమోదు చేయవద్దు. పిన్ నమోదు చేయడం అనేది కేవలం డబ్బు పంపడానికి మాత్రమే! కార్డు బ్లాక్ అయిందని మోసగాళ్లు ఫోన్ చేసి OTP దొంగిలిస్తారు.",
        linkText: "సైబర్ భద్రతా చెక్‌లిస్ట్ చూడండి",
        tab: "cyber"
      },
      ta: {
        text: "<strong>முக்கிய பாதுகாப்பு விதி:</strong> பணத்தைப் பெறுவதற்கு ஒருபோதும் உங்கள் OTP-ஐ பகிரவோ அல்லது UPI PIN-ஐ உள்ளிடவோ வேண்டாம். PIN-ஐ உள்ளிடுவது பணம் அனுப்புவதற்கு மட்டுமே! கார்டு முடக்கப்பட்டுள்ளதாகக் கூறி ஏமாற்றுபவர்கள் OTP-ஐ திருட முயல்வார்கள்.",
        linkText: "சைபர் பாதுகாப்பு பட்டியலைச் சரிபார்க்கவும்",
        tab: "cyber"
      }
    }
  },
  cyber_phishing: {
    keywords: {
      en: ["phishing", "fake link", "lottery", "gift", "electricity bill", "sms link", "unverified link"],
      hi: ["फ़िशिंग", "नकली लिंक", "लॉटरी", "उपहार", "बिजली बिल", "एसएमएस लिंक", "फेक लिंक"],
      te: ["ఫిషింగ్", "నకిలీ లింక్", "లాటరీ", "గిఫ్ట్", "కరెంట్ బిల్లు", "ఎస్ఎంఎస్ లింక్"],
      ta: ["ஃபிஷிங்", "போலி லிங்க்", "லாட்டரி", "பரிசு", "மின்சார கட்டணம்", "எஸ்எம்எஸ் லிங்க்"]
    },
    responses: {
      en: {
        text: "Phishing links mimic genuine websites (like your bank or power company) to steal login details. Always inspect the URL. If it does not start with 'https://' or contains weird domain spelling, avoid it. Banks never request passwords or PINs via email/SMS links.",
        linkText: "Learn about Phishing Prevention",
        tab: "cyber"
      },
      hi: {
        text: "फ़िशिंग लिंक आपकी लॉगिन जानकारी चुराने के लिए असली वेबसाइटों (जैसे आपके बैंक या बिजली कंपनी) की नकल करते हैं। हमेशा यूआरएल (URL) की जांच करें। यदि यह 'https://' से शुरू नहीं होता या स्पेलिंग अजीब है, तो दूर रहें। बैंक कभी भी लिंक से पासवर्ड नहीं मांगते।",
        linkText: "फ़िशिंग रोकथाम के बारे में जानें",
        tab: "cyber"
      },
      te: {
        text: "ఫిషింగ్ లింకులు లాగిన్ వివరాలను దొంగిలించడానికి మీ బ్యాంక్ లేదా విద్యుత్ సంస్థ వెబ్‌సైట్ వలె నకిలీగా సృష్టించబడతాయి. ఎప్పుడూ లింక్ అడ్రస్ తనిఖీ చేయండి. 'https://' లేకపోతే లేదా తప్పుగా ఉంటే క్लिक్ చేయవద్దు.",
        linkText: "ఫిషింగ్ నివారణ గురించి తెలుసుకోండి",
        tab: "cyber"
      },
      ta: {
        text: "ஃபிஷிங் லிங்க்குகள் உங்கள் உள்நுழைவு விபரங்களைத் திருட போலி இணையதளங்களை உருவாக்குகின்றன. எப்போதும் இணைய முகவரியை (URL) சரிபார்க்கவும். 'https://' என்று தொடங்கவில்லை என்றால் அதைத் தவிர்க்கவும். வங்கிகள் ஒருபோதும் லிங்க் மூலம் பாஸ்வேர்ட் கேட்காது.",
        linkText: "ஃபிஷிங் தடுப்பு பற்றி அறியவும்",
        tab: "cyber"
      }
    }
  },
  cyber_bullying: {
    keywords: {
      en: ["cyberbullying", "bullying", "harassment", "fake profile", "blackmail", "morphing", "online abuse"],
      hi: ["बुलिंग", "परेशान", "ब्लैकमेल", "फर्जी प्रोफाइल", "अश्लील", "ऑनलाइन उत्पीड़न", "धमकी"],
      te: ["వేధింపులు", "బ్లాక్‌మెయిల్", "నకిలీ ప్రొఫైల్", "మార్ఫింగ్", "ఆన్‌లైన్ బెదిరింపులు"],
      ta: ["துன்புறுத்தல்", "மிரட்டல்", "போலி கணக்கு", "மார்பிங்", "ஆன்லைன் மிரட்டல்"]
    },
    responses: {
      en: {
        text: "If you face cyberbullying, blackmail, or photo morphing: 1) Do not panic and NEVER pay money. 2) Block the sender immediately. 3) Take screenshots as evidence. 4) File a complaint at www.cybercrime.gov.in or dial 1930.",
        linkText: "Read Social Safety Guidelines",
        tab: "cyber"
      },
      hi: {
        text: "यदि आप साइबर बुलिंग, ब्लैकमेल या फोटो मॉर्फिंग का सामना कर रहे हैं: 1) घबराएं नहीं और कभी भी पैसे न दें। 2) भेजने वाले को तुरंत ब्लॉक करें। 3) सबूत के रूप में स्क्रीनशॉट लें। 4) www.cybercrime.gov.in पर शिकायत दर्ज करें या 1930 डायल करें।",
        linkText: "सामाजिक सुरक्षा दिशानिर्देश पढ़ें",
        tab: "cyber"
      },
      te: {
        text: "మీరు సైబర్ వేధింపులు లేదా బ్లాక్‌మెయిల్ ఎదుర్కొంటుంటే: 1) భయపడకండి, డబ్బులు చెల్లించవద్దు. 2) ఆ వ్యక్తిని వెంటనే బ్లాక్ చేయండి. 3) స్క్రీన్‌షాట్ ఆధారాలను భద్రపరచండి. 4) www.cybercrime.gov.in లో లేదా 1930 నంబర్ ద్వారా ఫిర్యాదు చేయండి.",
        linkText: "సామాజిక భద్రతా నియమాలు చదవండి",
        tab: "cyber"
      },
      ta: {
        text: "நீங்கள் ஆன்லைன் மிரட்டல் அல்லது மார்பிங் அச்சுறுத்தலை எதிர்கொண்டால்: 1) பதட்டமடைய வேண்டாம், பணம் கொடுக்க வேண்டாம். 2) உடனே பிளாக் (Block) செய்யவும். 3) ஸ்கிரீன்ஷாட் ஆதாரம் சேமிக்கவும். 4) www.cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.",
        linkText: "சமூக பாதுகாப்பு வழிகாட்டியைப் படிக்கவும்",
        tab: "cyber"
      }
    }
  },
  body_safety_kids: {
    keywords: {
      en: ["good touch", "bad touch", "swimsuit rule", "private parts", "touch safety", "kids safety", "child body safety"],
      hi: ["गुड टच", "बैड टच", "अच्छा स्पर्श", "बुरा स्पर्श", "प्राइवेट पार्ट", "बच्चों की सुरक्षा", "शरीर की सुरक्षा"],
      te: ["గుడ్ టచ్", "బ్యాడ్ టచ్", "మంచి స్పర్శ", "అసురక్షిత స్పర్శ", "ప్రైవేట్ భాగాలు", "శరీర భద్రత"],
      ta: ["குட் டச்", "பேட் டச்", "நல்ல தொடுதல்", "பாதுகாப்பற்ற தொடுதல்", "உடல் உறுப்புகள்", "உடல் பாதுகாப்பு"]
    },
    responses: {
      en: {
        text: "Your body is your own! A Good Touch makes you feel safe, comfortable, and loved. A Bad Touch makes you feel scared, confused, or uncomfortable. Your private parts are areas covered by a swimsuit. If anyone touches them or asks you to keep it a secret, practice the 3 Rules: 1. Say NO! 2. RUN away! 3. TELL a trusted adult!",
        linkText: "See Child Body Safety Rules",
        tab: "sexed"
      },
      hi: {
        text: "आपका शरीर आपका अपना है! गुड टच आपको सुरक्षित और आरामदायक महसूस कराता है। बैड टच आपको डराता या असहज महसूस कराता है। आपके स्विमसूट (Swimsuit) से ढके हुए अंग आपके प्राइवेट अंग हैं। यदि कोई इन्हें छूता है या गुप्त रखने को कहता है, तो: 1. ना कहें! 2. भाग जाएं! 3. किसी भरोसेमंद व्यक्ति को बताएं!",
        linkText: "बाल शारीरिक सुरक्षा नियम देखें",
        tab: "sexed"
      },
      te: {
        text: "మీ శరీరం మీ స్వంతం! గుడ్ టచ్ మిమ్మల్ని సురక్షితంగా ఉంచుతుంది. బ్యాడ్ టచ్ మిమ్మల్ని భయపెడుతుంది. స్విమ్‌సూట్ కప్పే భాగాలు మీ రహస్య భాగాలు. ఎవరైనా వాటిని తాకడానికి ప్రయత్నిస్తే: 1. వద్దు అని గట్టిగా చెప్పండి! 2. పారిపోండి! 3. నమ్మకమైన పెద్దలకు చెప్పండి!",
        linkText: "బాలల శరీర భద్రతా నియమాలు చూడండి",
        tab: "sexed"
      },
      ta: {
        text: "உங்கள் உடல் உங்களுடையது! குட் டச் உங்களை பாதுகாப்பாக உணரச் செய்யும். பேட் டச் உங்களை பயமுறுத்தும் அல்லது அசௌகரியப்படுத்தும். நீச்சலுடை மறைக்கும் பகுதிகள் தனிப்பட்ட உறுப்புகள் ஆகும். யாராவது அதைத் தொட்டால்: 1. வேண்டாம் என்று சொல்! 2. ஓடிவிடு! 3. நம்பிக்கையான பெரியவர்களிடம் சொல்!",
        linkText: "குழந்தைகள் உடல் பாதுகாப்பு விதிகளைப் பார்க்கவும்",
        tab: "sexed"
      }
    }
  },
  consent_teens: {
    keywords: {
      en: ["consent", "healthy relationship", "boundaries", "teen safety", "online privacy photos", "respect", "relationship safety"],
      hi: ["सहमति", "स्वस्थ संबंध", "सीमाएं", "किशोर सुरक्षा", "ऑनलाइन गोपनीयता फोटो", "सम्मान"],
      te: ["అంగీకారం", "ఆరోగ్యకరమైన సంబంధాలు", "పరిధులు", "యువత భద్రత", "ఆన్‌లైన్ ఫోటోలు", "గౌరవం"],
      ta: ["அனுமதி", "உறவுகள்", "எல்லைகள்", "இளைஞர்கள் பாதுகாப்பு", "ஆன்லைன் புகைப்படங்கள்", "மரியாதை"]
    },
    responses: {
      en: {
        text: "Consent is a clear, voluntary, and continuous agreement. Silence, hesitation, or 'maybe' does not mean yes. For teenagers, maintaining online privacy is critical: never share intimate photos or passwords, and always respect other people's physical and digital personal boundaries.",
        linkText: "Read Consent Guidelines",
        tab: "sexed"
      },
      hi: {
        text: "सहमति एक स्पष्ट, स्वैच्छिक और निरंतर समझौता है। चुप्पी या हिचकिचाहट का मतलब 'हाँ' नहीं होता। किशोरों के लिए ऑनलाइन गोपनीयता बहुत महत्वपूर्ण है: कभी भी अंतरंग तस्वीरें साझा न करें और हमेशा दूसरों की सीमाओं का सम्मान करें।",
        linkText: "सहमति दिशानिर्देश पढ़ें",
        tab: "sexed"
      },
      te: {
        text: "అంగీకారం అంటే ఇరుపక్షాల సంపూర్ణ సమ్మతి. నిశ్శబ్దం అంటే ఒప్పుకున్నట్లు కాదు. యువత ఆన్‌లైన్ గోప్యత విషయంలో జాగ్రత్తగా ఉండాలి: రహస్య ఫోటోలు షేర్ చేయవద్దు మరియు ఇతరుల భౌతిక, డిజిటల్ పరిధులను గౌరవించండి.",
        linkText: "అంగీకార మార్గదర్శకాలు చదవండి",
        tab: "sexed"
      },
      ta: {
        text: "அனுமதி என்பது தெளிவான, தானாக முன்வந்த உடன்பாடு ஆகும். மௌனம் அனுமதி அல்ல. பதின்ம வயதினர் ஆன்லைன் தனியுரிமையில் கவனமாக இருக்க வேண்டும்: நெருக்கமான புகைப்படங்களை பகிர வேண்டாம், மற்றவர்களின் எல்லைகளை மதிக்கவும்.",
        linkText: "அனுமதி வழிகாட்டுதல்களைப் படிக்கவும்",
        tab: "sexed"
      }
    }
  },
  constitution_rights: {
    keywords: {
      en: ["fundamental rights", "rights", "constitution", "equality", "freedom", "article 21", "article 32", "constitutional remedies", "democracy"],
      hi: ["मौलिक अधिकार", "अधिकार", "संविधान", "समानता", "स्वतंत्रता", "अनुच्छेद 21", "अनुच्छेद 32", "लोकतंत्र"],
      te: ["ప్రాథమిక హక్కులు", "హక్కులు", "రాజ్యాంగం", "సమానత్వం", "స్వేచ్ఛ", "ఆర్టికల్ 21", "ఆర్టికల్ 32", "ప్రజాస్వామ్యం"],
      ta: ["அடிப்படை உரிமைகள்", "உரிமைகள்", "அரசியலமைப்பு", "சமத்துவம்", "சுதந்திரம்", "பிரிவு 21", "பிரிவு 32", "ஜனநாயகம்"]
    },
    responses: {
      en: {
        text: "The Constitution provides six Fundamental Rights. Highlights include Article 14 (Right to Equality), Article 19 (Freedom of Speech and Assembly), Article 21 (Right to Life and Liberty), and Article 32 (Constitutional Remedies, allowing citizens to approach the Supreme Court directly if rights are violated).",
        linkText: "Explore Fundamental Rights",
        tab: "rights"
      },
      hi: {
        text: "संविधान छह मौलिक अधिकार प्रदान करता है। मुख्य अधिकारों में शामिल हैं: अनुच्छेद 14 (समानता का अधिकार), अनुच्छेद 19 (भाषण और सभा की स्वतंत्रता), अनुच्छेद 21 (जीवन और स्वतंत्रता का अधिकार), और अनुच्छेद 32 (संवैधानिक उपचारों का अधिकार, जो अधिकारों के उल्लंघन पर सीधे सुप्रीम कोर्ट जाने की अनुमति देता है)।",
        linkText: "मौलिक अधिकारों का अन्वेषण करें",
        tab: "rights"
      },
      te: {
        text: "మన రాజ్యాంగం పౌరులకు 6 ప్రాథమిక హక్కులను కల్పించింది. ముఖ్యమైనవి: ఆర్టికల్ 14 (సమానత్వం), ఆర్టికల్ 19 (వాక్ స్వాతంత్ర్యం), ఆర్టికల్ 21 (జీవించే హక్కు), మరియు ఆర్టికల్ 32 (పరిహార హక్కు - హక్కుల భంగం వాటిల్లితే నేరుగా సుప్రీంకోర్టును ఆశ్రయించవచ్చు).",
        linkText: "ప్రాథమిక హక్కులను అన్వేషించండి",
        tab: "rights"
      },
      ta: {
        text: "அரசியலமைப்பு ஆறு அடிப்படை உரிமைகளை வழங்குகிறது. முக்கிய அம்சங்கள்: பிரிவு 14 (சமத்துவ உரிமை), பிரிவு 19 (பேச்சு மற்றும் கூடும் உரிமை), பிரிவு 21 (வாழும் உரிமை), மற்றும் பிரிவு 32 (உரிமைகள் மீறப்பட்டால் உச்ச நீதிமன்றத்தை அணுகும் உரிமை).",
        linkText: "அடிப்படை உரிமைகளை ஆராயுங்கள்",
        tab: "rights"
      }
    }
  },
  constitution_duties: {
    keywords: {
      en: ["fundamental duties", "duties", "article 51a", "responsibilities of citizens", "environment protection", "brotherhood"],
      hi: ["मौलिक कर्तव्य", "कर्तव्य", "अनुच्छेद 51ए", "नागरिकों के कर्तव्य", "पर्यावरण संरक्षण"],
      te: ["ప్రాథమిక విధులు", "విధులు", "ఆర్టికల్ 51A", "పౌర బాధ్యతలు", "పర్యావరణ రక్షణ"],
      ta: ["அடிப்படை கடமைகள்", "கடமைகள்", "பிரிவு 51A", "குடிமக்கள் கடமைகள்", "சுற்றுச்சூழல் பாதுகாப்பு"]
    },
    responses: {
      en: {
        text: "Under Article 51A, citizens have 11 Fundamental Duties. Core duties include: 1) Respecting the Constitution, National Flag, and National Anthem. 2) Protecting the natural environment (forests, rivers, wildlife). 3) Promoting harmony and common brotherhood. 4) Safeguarding public property.",
        linkText: "Review Fundamental Duties",
        tab: "rights"
      },
      hi: {
        text: "अनुच्छेद 51ए के तहत नागरिकों के 11 मौलिक कर्तव्य हैं। मुख्य कर्तव्य: 1) संविधान, राष्ट्रध्वज और राष्ट्रगान का सम्मान करना। 2) प्राकृतिक पर्यावरण (वन, नदियां, वन्यजीव) की रक्षा करना। 3) सद्भाव और भाईचारे को बढ़ावा देना। 4) सार्वजनिक संपत्ति की रक्षा करना।",
        linkText: "मौलिक कर्तव्यों की समीक्षा करें",
        tab: "rights"
      },
      te: {
        text: "ఆర్టికల్ 51A ప్రకారం పౌరులకు 11 ప్రాథమిక విధులు ఉన్నాయి. ముఖ్యమైనవి: 1) రాజ్యాంగాన్ని, జాతీయ జెండాను, జాతీయ గీతాన్ని గౌరవించడం. 2) పర్యావరణాన్ని (అడవులు, నదులు) రక్షించడం. 3) సోదరభావాన్ని పెంపొందించడం. 4) ప్రభుత్వ ఆస్తిని కాపాడటం.",
        linkText: "ప్రాథమిక విధులను సమీక్షించండి",
        tab: "rights"
      },
      ta: {
        text: "பிரிவு 51A-ன் கீழ் குடிமக்களுக்கு 11 அடிப்படை கடமைகள் உள்ளன. முக்கிய கடமைகள்: 1) அரசியலமைப்பு, தேசியக் கொடி மற்றும் கீதத்தை மதித்தல். 2) இயற்கை சூழலைப் (காடுகள், ஆறுகள்) பாதுகாத்தல். 3) நல்லிணக்கத்தை வளர்த்தல். 4) பொதுச் சொத்துக்களைப் பாதுகாத்தல்.",
        linkText: "அடிப்படை கடமைகளைச் சரிபார்க்கவும்",
        tab: "rights"
      }
    }
  },
  helpline_numbers: {
    keywords: {
      en: ["helpline", "emergency number", "phone number", "childline", "cyber helpline", "police", "fire", "call emergency", "112", "1098", "1930", "1091"],
      hi: ["हेल्पलाइन", "आपातकालीन नंबर", "फोन नंबर", "चाइल्डलाइन", "साइबर हेल्पलाइन", "पुलिस", "कॉल आपातकालीन", "११२", "१०९८", "१९३०", "१०९१"],
      te: ["హెల్ప్ లైన్", "అత్యవసర నంబర్", "ఫోన్ నంబర్", "చైల్డ్ లైన్", "సైబర్ హెల్ప్ లైన్", "పోలీస్", "112", "1098", "1930", "1091"],
      ta: ["உதவி எண்", "அவசர எண்", "தொலைபேசி எண்", "சைல்டுலைன்", "சைபர் உதவி", "காவல்துறை", "112", "1098", "1930", "1091"]
    },
    responses: {
      en: {
        text: "Save these free, 24/7 National Helplines: <strong>112</strong> (Unified Emergency - Police/Fire/Health), <strong>1098</strong> (Childline - Child Protection), <strong>1930</strong> (Cyber Crime Financial Fraud), and <strong>1091 / 181</strong> (Women Helpline). Call immediately when assistance is needed.",
        linkText: "View Emergency Helpline directory",
        tab: "helpline"
      },
      hi: {
        text: "इन निःशुल्क, 24/7 राष्ट्रीय हेल्पलाइनों को सहेजें: <strong>112</strong> (एकीकृत आपातकालीन - पुलिस/दमकल/स्वास्थ्य), <strong>1098</strong> (चाइल्डलाइन - बाल संरक्षण), <strong>1930</strong> (साइबर वित्तीय धोखाधड़ी), और <strong>1091 / 181</strong> (महिला हेल्पलाइन)। आवश्यकता पड़ने पर तुरंत कॉल करें।",
        linkText: "आपातकालीन हेल्पलाइन निर्देशिका देखें",
        tab: "helpline"
      },
      te: {
        text: "ఈ ఉచిత 24/7 జాతీయ అత్యవసర నంబర్లను భద్రపరుచుకోండి: <strong>112</strong> (పోలీస్, ఫైర్, హెల్త్), <strong>1098</strong> (చైల్డ్ లైన్ - బాలల రక్షణ), <strong>1930</strong> (సైబర్ ఆర్థిక మోసాలు), మరియు <strong>1091 / 181</strong> (మహిళా హెల్ప్ లైన్). ఆపదలో వెంటనే కాల్ చేయండి.",
        linkText: "అత్యవసర హెల్ప్ లైన్ల జాబితా చూడండి",
        tab: "helpline"
      },
      ta: {
        text: "இந்த இலவச, 24/7 தேசிய உதவி எண்களைச் சேமிக்கவும்: <strong>112</strong> (அவசர உதவி - காவல்/தீயணைப்பு/மருத்துவம்), <strong>1098</strong> (சைல்டுலைன் - குழந்தைகள் பாதுகாப்பு), <strong>1930</strong> (சைபர் நிதிய மோசடி), மற்றும் <strong>1091 / 181</strong> (பெண்கள் உதவி எண்). தேவைப்படும்போது உடனே அழைக்கவும்.",
        linkText: "அவசரகால உதவி எண்கள் பட்டியலைப் பார்க்கவும்",
        tab: "helpline"
      }
    }
  }
};

const CHATBOT_FALLBACKS = {
  en: {
    text: "I couldn't find a exact match for your question. As an offline assistant, I can best help with: child protection laws (POCSO), preventing online scams (OTP & UPI fraud), body safety rules (Good & Bad touch), constitutional rights, and national emergency helplines. Try typing key terms or click one of the suggested topics below.",
    suggestions: ["What is POCSO Act?", "How to report cyber fraud?", "What is bad touch?", "List fundamental rights"]
  },
  hi: {
    text: "मुझे आपके प्रश्न का सटीक मिलान नहीं मिला। एक ऑफ़लाइन सहायक के रूप में, मैं मुख्य रूप से: बाल संरक्षण कानून (पॉक्सो), ऑनलाइन घोटालों (ओटीपी और यूपीआई धोखाधड़ी) से बचाव, शारीरिक सुरक्षा नियम (गुड और बैड टच), मौलिक अधिकार और राष्ट्रीय आपातकालीन हेल्पलाइनों के बारे में मदद कर सकता हूँ। कृपया मुख्य शब्द टाइप करें या नीचे दिए गए किसी विषय पर क्लिक करें।",
    suggestions: ["पॉक्सो कानून क्या है?", "साइबर फ्रॉड की रिपोर्ट कैसे करें?", "बैड टच क्या है?", "मौलिक अधिकारों की सूची"]
  },
  te: {
    text: "మీ ప్రశ్నకు ఖచ్చితమైన సమాధానం లభించలేదు. ఆఫ్ లైన్ సహాయకుడిగా నేను: బాలల రక్షణ చట్టాలు (పోక్సో), ఆన్ లైన్ మోసాల నివారణ (OTP & UPI మోసాలు), శరీర భద్రతా నియమాలు (గుడ్ & బ్యాడ్ టచ్), ప్రాథమిక హక్కులు మరియు అత్యవసర హెల్ప్ లైన్ల గురించి మాత్రమే సహాయపడగలను. దయచేసి ముఖ్యాంశాలను టైప్ చేయండి లేదా క్రింది సూచనలను క్లిక్ చేయండి.",
    suggestions: ["పోక్సో చట్టం అంటే ఏమిటి?", "సైబర్ మోసాలను ఎలా నివేదించాలి?", "బ్యాడ్ టచ్ అంటే ఏమిటి?", "ప్రాథమిక హక్కుల జాబితా"]
  },
  ta: {
    text: "உங்கள் கேள்விக்கான சரியான விடையை என்னால் கண்டறிய முடியவில்லை. ஆஃப்லைன் உதவியாளராக நான்: குழந்தைகள் பாதுகாப்பு சட்டங்கள் (போக்சோ), ஆன்லைன் மோசடி தடுப்பு (OTP & UPI மோசடி), உடல் பாதுகாப்பு விதிகள் (குட் & பேட் டச்), அடிப்படை உரிமைகள் மற்றும் அவசர உதவி எண்கள் பற்றி உதவ முடியும். தயவுசெய்து முக்கிய சொற்களை டைப் செய்யவும் அல்லது கீழே உள்ள பரிந்துரைகளை சொடுக்கவும்.",
    suggestions: ["போக்சோ சட்டம் என்றால் என்ன?", "சைபர் மோசடியை எவ்வாறு புகாரளிப்பது?", "பேட் டச் என்றால் என்ன?", "அடிப்படை உரிமைகளின் பட்டியல்"]
  }
};

function getChatbotResponse(query, lang = "en") {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return null;

  let bestMatch = null;
  let highestScore = 0;

  // Simple token matching
  for (const [intentId, data] of Object.entries(CHATBOT_KNOWLEDGE)) {
    const keywords = data.keywords[lang] || data.keywords["en"];
    let score = 0;
    
    // Check for exact phrases or single word matches
    keywords.forEach(keyword => {
      const regex = new RegExp("\\b" + keyword + "\\b", "gi");
      if (cleanQuery.includes(keyword)) {
        score += 1;
        // Boost score for exact phrase match
        if (cleanQuery === keyword) {
          score += 2;
        }
      }
    });

    if (score > highestScore) {
      highestScore = score;
      bestMatch = intentId;
    }
  }

  // Check threshold
  if (highestScore >= 1 && bestMatch) {
    const matchedData = CHATBOT_KNOWLEDGE[bestMatch];
    const responseObj = matchedData.responses[lang] || matchedData.responses["en"];
    return {
      text: responseObj.text,
      links: [
        {
          label: responseObj.linkText,
          tab: responseObj.tab
        }
      ]
    };
  }

  // Multilingual fallback response
  const fallback = CHATBOT_FALLBACKS[lang] || CHATBOT_FALLBACKS["en"];
  return {
    text: fallback.text,
    suggestions: fallback.suggestions,
    isFallback: true
  };
}
