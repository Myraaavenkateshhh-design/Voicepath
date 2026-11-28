(function () {
  'use strict';

  const STORAGE_KEY = 'voicepath.round2.v1';

  const LANGUAGES = {
    'en-IN': {
      label: 'English',
      speech: 'en-IN',
      strings: {
        headlineHtml: 'Find your direction,<br /><span>one conversation at a time.</span>',
        stageSub: "Tell me what you enjoy, what you're good at, and what you want to explore. I'll ask a few questions and build a plan with you.",
        status: 'Tap the mic and speak naturally. You can mix English and Hindi.',
        hint: 'Voice is the main way to use VoicePath. Typing is always available below.',
        heard: 'I heard',
        confirm: 'Did I understand that correctly?',
        typedPlaceholder: 'Type instead…',
        welcome: "Hi! I'm VoicePath. I'll help you explore education and career directions without forcing one fixed answer. Let's start with where you are right now.",
        ready: 'Thanks. I have enough to suggest a few pathways. These are possibilities to explore, not a guarantee or a single fixed career. I have also added an action plan to My Journey.',
        readyExploratory: 'Thanks. Your answers do not strongly match one pathway yet, so I am showing exploratory options rather than calling them personalised. You can edit your details or continue exploring.',
        clarify: "I didn't catch a clear answer. Could you say that in a few words?",
        clarifyEducation: 'Which class are you in — 9, 10, 11 or 12?',
        repeat: 'No problem. Please say it again, or type below.',
        denied: 'Microphone access is blocked. Please allow it in your browser settings, or type below.',
        unsupported: 'Voice input is not supported in this browser. Please use Chrome or Edge, or type below.',
        noSpeech: "I didn't hear anything. Tap the mic and try again.",
        listening: 'Listening… speak naturally.',
        processing: 'Let me think about that…',
        fees: "I won't guess fees. Tuition and living costs change by university, course and city. Please check the official university page and current visa requirements.",
        correction: "Thanks, I've updated that. You can change more details in My Journey, or continue below.",
        completed: "Your plan is ready. You can edit your details in My Journey, or tell me what you'd like to change.",
        pathwayTitle: 'Possible directions for you',
        pathwaySub: 'VoicePath suggests a few options — not one fixed career. Each comes with reasons, uncertainties and alternatives.',
        journeyTitle: 'Your personalised dashboard',
        journeySub: 'Your profile, explored pathways, tasks and progress — saved on this browser.',
        nextStart: 'Start the voice conversation',
        progressWaiting: 'Your plan is waiting',
        progressWaitingText: 'Complete the conversation to generate an action plan.',
        progressReady: 'You are making progress',
        progressReadyText: 'Tick off tasks as you complete them. Small steps count.',
        noPathways: 'No pathways explored yet. Start a conversation to see options.',
        noTasks: 'Your tasks will appear after you complete the conversation.',
        noMilestones: 'Milestones will appear here.',
        notSet: 'Not set',
        student: 'Student',
        educationNotSet: 'Education not set',
        illustrative: 'Illustrative guidance',
        ruleBased: 'Rule-based guide'
      },
      questions: {
        educationLevel: "Are you in school or college? If you're in school, which class — 9, 10, 11 or 12?",
        clarifyEducation: 'Which class are you in — 9, 10, 11 or 12?',
        stream: 'Which stream or course are you in — Science, Commerce, Humanities, or something else?',
        interests: 'What subjects or activities do you enjoy? You can mention a few — for example technology, business, biology, design, law, sports or media.',
        strengths: "What do you feel you're good at? For example analysing problems, creative work, explaining things, leading a team or helping people.",
        subjects: 'Which school subjects do you like or want to explore?',
        goal: 'What would you like help with right now — choosing a course, exploring careers, studying abroad, entrance exams, or scholarships?',
        constraints: "Any constraints I should keep in mind — budget, location, or how much time you have? You can also say 'no constraints'.",
        clarify: "I didn't catch a clear answer. Could you say that in a few words?"
      }
    },
    'hi-IN': {
      label: 'हिंदी',
      speech: 'hi-IN',
      strings: {
        headlineHtml: 'अपनी दिशा खोजें,<br /><span>एक बातचीत से शुरुआत करें।</span>',
        stageSub: 'बताइए आपको क्या पसंद है, आप किस चीज़ में अच्छे हैं, और आगे क्या explore करना चाहते हैं। मैं कुछ सवाल पूछकर आपके साथ plan बनाऊँगा।',
        status: 'माइक दबाइए और आराम से बोलिए। आप English और Hindi मिला सकते हैं।',
        hint: 'VoicePath में voice मुख्य तरीका है। नीचे type करने का option भी हमेशा है।',
        heard: 'मैंने सुना',
        confirm: 'क्या मैंने सही समझा?',
        typedPlaceholder: 'या यहाँ type करें…',
        welcome: 'नमस्ते! मैं VoicePath हूँ। मैं आपको education और career की दिशाएँ explore करने में मदद करूँगा — किसी एक fixed जवाब के लिए नहीं। पहले बताइए आप अभी किस stage पर हैं।',
        ready: 'धन्यवाद। अब मेरे पास कुछ pathways suggest करने के लिए पर्याप्त जानकारी है। ये possibilities हैं, guarantee या एक fixed career नहीं। मैंने My Journey में action plan भी जोड़ दिया है।',
        readyExploratory: 'धन्यवाद। आपके जवाब किसी एक pathway से मज़बूती से नहीं मिल रहे, इसलिए मैं इन्हें personalised कहने के बजाय exploratory options दिखा रहा हूँ। आप details edit कर सकते हैं या आगे explore कर सकते हैं।',
        clarify: 'मुझे साफ जवाब समझ नहीं आया। कृपया कुछ शब्दों में फिर से बताइए।',
        clarifyEducation: 'आप किस class में हैं — 9, 10, 11 या 12?',
        repeat: 'कोई बात नहीं। कृपया फिर से बोलिए, या नीचे type करें।',
        denied: 'माइक्रोफ़ोन की permission बंद है। Browser settings में allow करें, या नीचे type करें।',
        unsupported: 'इस browser में voice input नहीं है। Chrome या Edge use करें, या नीचे type करें।',
        noSpeech: 'मुझे कुछ सुनाई नहीं दिया। माइक दबाकर फिर से कोशिश करें।',
        listening: 'सुन रहा हूँ… आराम से बोलिए।',
        processing: 'ज़रा सोचने दीजिए…',
        fees: 'मैं fees का अंदाज़ा नहीं लगाऊँगा। Tuition और living cost university, course और शहर के हिसाब से बदलते हैं। Official university page और visa requirements ज़रूर देखें।',
        correction: 'धन्यवाद, मैंने वह update कर दिया है। और details My Journey में बदल सकते हैं, या नीचे जारी रखें।',
        completed: 'आपका plan तैयार है। Details My Journey में edit कर सकते हैं, या बताइए क्या बदलना है।',
        pathwayTitle: 'आपके लिए संभावित दिशाएँ',
        pathwaySub: 'VoicePath कुछ options suggest करता है — एक fixed career नहीं। हर option के कारण, uncertainties और alternatives दिए गए हैं।',
        journeyTitle: 'आपका personalised dashboard',
        journeySub: 'आपकी profile, explored pathways, tasks और progress — इस browser में saved।',
        nextStart: 'Voice conversation शुरू करें',
        progressWaiting: 'आपका plan इंतज़ार कर रहा है',
        progressWaitingText: 'Action plan के लिए conversation पूरी करें।',
        progressReady: 'आप आगे बढ़ रहे हैं',
        progressReadyText: 'Tasks पूरे होने पर tick करें। छोटे steps भी मायने रखते हैं।',
        noPathways: 'अभी कोई pathway explore नहीं हुआ। Conversation शुरू करें।',
        noTasks: 'Conversation पूरी होने के बाद tasks दिखेंगे।',
        noMilestones: 'Milestones यहाँ दिखेंगे।',
        notSet: 'सेट नहीं',
        student: 'Student',
        educationNotSet: 'Education सेट नहीं',
        illustrative: 'Illustrative guidance',
        ruleBased: 'Rule-based guide'
      },
      questions: {
        educationLevel: 'आप school में हैं या college में? अगर school में हैं, तो किस class में — 9, 10, 11 या 12?',
        clarifyEducation: 'आप किस class में हैं — 9, 10, 11 या 12?',
        stream: 'आपका stream या course क्या है — Science, Commerce, Humanities, या कुछ और?',
        interests: 'आपको कौन से subjects या activities पसंद हैं? जैसे technology, business, biology, design, law, sports या media।',
        strengths: 'आपको किस चीज़ में अच्छा लगता है? जैसे problems analyse करना, creative work, समझाना, team lead करना या लोगों की मदद करना।',
        subjects: 'आपको कौन से school subjects पसंद हैं या explore करने हैं?',
        goal: 'अभी आपको किस चीज़ में मदद चाहिए — course चुनना, careers explore करना, abroad पढ़ना, entrance exams, या scholarships?',
        constraints: 'कोई constraint है जो ध्यान में रखना चाहिए — budget, location, या कितना time है? आप "no constraints" भी कह सकते हैं।',
        clarify: 'मुझे साफ जवाब समझ नहीं आया। कृपया कुछ शब्दों में फिर से बताइए।'
      }
    }
  };

  const INTEREST_LIBRARY = [
    { label: 'Technology', synonyms: ['technology', 'tech', 'computer', 'computers', 'coding', 'software', 'programming', 'ai', 'robotics', 'app'] },
    { label: 'Business', synonyms: ['business', 'commerce', 'management', 'marketing', 'entrepreneur', 'startup', 'bba'] },
    { label: 'Finance', synonyms: ['finance', 'accounts', 'accounting', 'economics', 'banking', 'investment', 'stock'] },
    { label: 'Healthcare', synonyms: ['medicine', 'medical', 'health', 'biology', 'doctor', 'nursing', 'healthcare', 'hospital'] },
    { label: 'Design', synonyms: ['design', 'art', 'drawing', 'creative', 'fashion', 'architecture', 'ux', 'ui', 'animation'] },
    { label: 'Law', synonyms: ['law', 'legal', 'debate', 'policy', 'justice', 'lawyer'] },
    { label: 'Social impact', synonyms: ['social', 'psychology', 'sociology', 'teaching', 'helping people', 'community', 'ngo', 'counselling'] },
    { label: 'Media', synonyms: ['media', 'journalism', 'writing', 'content', 'film', 'communication', 'public speaking'] },
    { label: 'Environment', synonyms: ['environment', 'climate', 'nature', 'sustainability', 'geography', 'agriculture'] },
    { label: 'Defence & sports', synonyms: ['defence', 'defense', 'army', 'navy', 'air force', 'police', 'sports', 'fitness'] },
    { label: 'Data & research', synonyms: ['data', 'statistics', 'maths', 'analytics', 'research', 'science'] },
    { label: 'Engineering', synonyms: ['engineering', 'mechanical', 'civil', 'electrical', 'electronics', 'machines', 'construction'] }
  ];

  const STRENGTH_LIBRARY = [
    { label: 'Analytical', synonyms: ['analytical', 'analysis', 'maths', 'logic', 'problem solving', 'reasoning', 'data'] },
    { label: 'Creative', synonyms: ['creative', 'imagination', 'design', 'drawing', 'writing', 'music', 'art'] },
    { label: 'Communication', synonyms: ['communication', 'speaking', 'explaining', 'debate', 'presentation', 'writing', 'talking'] },
    { label: 'Empathy', synonyms: ['empathy', 'listening', 'helping', 'caring', 'patience', 'understanding people'] },
    { label: 'Leadership', synonyms: ['leadership', 'leading', 'team', 'organising', 'management', 'captain'] },
    { label: 'Practical', synonyms: ['practical', 'hands on', 'building', 'fixing', 'experiment', 'making'] },
    { label: 'Research', synonyms: ['research', 'reading', 'curiosity', 'investigating', 'asking questions'] },
    { label: 'Discipline', synonyms: ['discipline', 'focus', 'consistency', 'sports', 'practice'] }
  ];

  const SUBJECT_LIBRARY = [
    { label: 'Mathematics', synonyms: ['maths', 'math', 'mathematics', 'algebra', 'calculus'] },
    { label: 'Physics', synonyms: ['physics'] },
    { label: 'Chemistry', synonyms: ['chemistry'] },
    { label: 'Biology', synonyms: ['biology', 'botany', 'zoology'] },
    { label: 'Computer Science', synonyms: ['computer science', 'computer', 'coding', 'informatics'] },
    { label: 'Economics', synonyms: ['economics', 'economy'] },
    { label: 'Accountancy', synonyms: ['accountancy', 'accounts', 'accounting'] },
    { label: 'Business Studies', synonyms: ['business studies', 'business'] },
    { label: 'History', synonyms: ['history'] },
    { label: 'Geography', synonyms: ['geography'] },
    { label: 'Political Science', synonyms: ['political science', 'civics', 'politics'] },
    { label: 'English', synonyms: ['english', 'literature'] },
    { label: 'Psychology', synonyms: ['psychology'] },
    { label: 'Sociology', synonyms: ['sociology'] },
    { label: 'Fine Arts', synonyms: ['fine arts', 'art', 'drawing', 'painting'] },
    { label: 'Physical Education', synonyms: ['physical education', 'sports', 'pe'] }
  ];

  const GOAL_LIBRARY = [
    { label: 'Choosing a course', synonyms: ['course', 'which course', 'choose course', 'stream', 'subject', 'study', 'studying', 'business', 'engineering', 'medicine', 'design', 'law'] },
    { label: 'Exploring careers', synonyms: ['career', 'job', 'profession', 'what should i become', 'doctor', 'engineer', 'designer', 'lawyer', 'scientist', 'teacher', 'chartered accountant'] },
    { label: 'Studying abroad', synonyms: ['abroad', 'foreign', 'usa', 'uk', 'canada', 'australia', 'germany', 'overseas'] },
    { label: 'Entrance exams', synonyms: ['exam', 'entrance', 'jee', 'neet', 'cuet', 'clat', 'sat'] },
    { label: 'Scholarships', synonyms: ['scholarship', 'financial aid', 'funding', 'fees help'] },
    { label: 'Skill building', synonyms: ['skill', 'portfolio', 'project', 'internship', 'experience'] }
  ];

  const PATHWAYS = [
    {
      id: 'tech', name: 'Technology & Software', nameHi: 'टेक्नोलॉजी और सॉफ्टवेयर', icon: '⌘',
      tags: ['technology', 'data & research', 'engineering', 'analytical', 'mathematics', 'computer science', 'physics'],
      streams: ['Science', 'Computer Science', 'Engineering'],
      goals: ['Choosing a course', 'Exploring careers', 'Entrance exams', 'Skill building', 'Studying abroad'],
      degrees: ['B.Tech in Computer Science', 'BCA', 'B.Sc. in Computer Science or Data Science'],
      degreesHi: ['Computer Science में B.Tech', 'BCA', 'Computer Science या Data Science में B.Sc.'],
      careers: ['Software developer', 'Data analyst', 'Cybersecurity analyst', 'Product engineer'],
      careersHi: ['Software developer', 'Data analyst', 'Cybersecurity analyst', 'Product engineer'],
      why: 'You may enjoy building things with logic, solving problems and working with computers. This pathway also connects to maths, data and engineering interests.',
      whyHi: 'आपको logic से चीज़ें बनाना, problems solve करना और computers के साथ काम करना पसंद हो सकता है। यह maths, data और engineering की रुचि से भी जुड़ता है।',
      uncertainties: 'It can be competitive and maths-heavy. The day-to-day work involves continuous learning, debugging and teamwork — not only coding alone.',
      uncertaintiesHi: 'यह competitive और maths-heavy हो सकता है। रोज़ के काम में लगातार सीखना, debugging और teamwork शामिल है — सिर्फ़ coding नहीं।',
      alternatives: 'Design & UX, business analytics, core engineering, or IT management if you want more people and product focus.',
      alternativesHi: 'Design & UX, business analytics, core engineering, या IT management — अगर आपको people और product focus ज़्यादा पसंद है।'
    },
    {
      id: 'business', name: 'Business, Finance & Entrepreneurship', nameHi: 'बिज़नेस, फाइनेंस और उद्यमिता', icon: '◈',
      tags: ['business', 'finance', 'economics', 'leadership', 'communication', 'accountancy', 'business studies'],
      streams: ['Commerce', 'Business', 'Humanities'],
      goals: ['Choosing a course', 'Exploring careers', 'Studying abroad', 'Entrance exams', 'Scholarships'],
      degrees: ['BBA / BMS', 'B.Com or B.Com (Hons)', 'BA Economics', 'Integrated MBA'],
      degreesHi: ['BBA / BMS', 'B.Com या B.Com (Hons)', 'BA Economics', 'Integrated MBA'],
      careers: ['Business analyst', 'Marketing and brand roles', 'Finance and banking', 'Consulting', 'Entrepreneurship'],
      careersHi: ['Business analyst', 'Marketing और brand roles', 'Finance और banking', 'Consulting', 'Entrepreneurship'],
      why: 'You may like understanding how organisations work, influencing decisions and working with people and numbers. This pathway keeps both higher education and early-career options open.',
      whyHi: 'आपको organisations कैसे काम करती हैं, decisions कैसे लिए जाते हैं, और लोगों व numbers के साथ काम करना पसंद हो सकता है। यह pathway higher education और early career दोनों options खुले रखता है।',
      uncertainties: 'The field is broad, so specialising matters. Some roles value internships, communication and practical experience as much as marks.',
      uncertaintiesHi: 'यह field बहुत broad है, इसलिए specialisation मायने रखता है। कुछ roles में marks के साथ internships, communication और practical experience भी ज़रूरी है।',
      alternatives: 'Economics and public policy, law, design management, or data analytics if you want more quantitative or creative work.',
      alternativesHi: 'Economics और public policy, law, design management, या data analytics — अगर आपको ज़्यादा quantitative या creative काम चाहिए।'
    },
    {
      id: 'healthcare', name: 'Medicine & Healthcare', nameHi: 'मेडिसिन और हेल्थकेयर', icon: '✚',
      tags: ['healthcare', 'biology', 'chemistry', 'empathy', 'research', 'social impact'],
      streams: ['Science', 'Medical'],
      goals: ['Choosing a course', 'Exploring careers', 'Entrance exams', 'Studying abroad'],
      degrees: ['MBBS', 'BDS', 'B.Sc. Nursing', 'Allied health and paramedical degrees'],
      degreesHi: ['MBBS', 'BDS', 'B.Sc. Nursing', 'Allied health और paramedical degrees'],
      careers: ['Doctor', 'Nurse', 'Public health specialist', 'Medical researcher', 'Healthcare manager'],
      careersHi: ['Doctor', 'Nurse', 'Public health specialist', 'Medical researcher', 'Healthcare manager'],
      why: 'You may be drawn to biology, health and helping people directly. Healthcare offers several routes — clinical, research, public health and management — not only MBBS.',
      whyHi: 'आप biology, health और लोगों की सीधी मदद की ओर आकर्षित हो सकते हैं। Healthcare में clinical, research, public health और management जैसे कई रास्ते हैं — सिर्फ़ MBBS नहीं।',
      uncertainties: 'Clinical routes are long and competitive. NEET and strong Biology/Chemistry preparation matter for many courses. Other healthcare roles have different requirements.',
      uncertaintiesHi: 'Clinical routes लंबे और competitive होते हैं। कई courses के लिए NEET और मज़बूत Biology/Chemistry तैयारी ज़रूरी है। दूसरे healthcare roles की requirements अलग होती हैं।',
      alternatives: 'Biotechnology, psychology, nutrition, public health, or healthcare management if you want health without a clinical route.',
      alternativesHi: 'Biotechnology, psychology, nutrition, public health, या healthcare management — अगर health में रहना है लेकिन clinical route नहीं चाहिए।'
    },
    {
      id: 'design', name: 'Design, Media & Creative Industries', nameHi: 'डिज़ाइन, मीडिया और क्रिएटिव इंडस्ट्री', icon: '✦',
      tags: ['design', 'media', 'creative', 'communication', 'fine arts', 'english'],
      streams: ['Humanities', 'Science', 'Commerce'],
      goals: ['Choosing a course', 'Exploring careers', 'Skill building', 'Studying abroad'],
      degrees: ['B.Des in product, communication or fashion design', 'B.Arch', 'BA in Journalism or Mass Communication', 'Animation and game design'],
      degreesHi: ['product, communication या fashion design में B.Des', 'B.Arch', 'Journalism या Mass Communication में BA', 'Animation और game design'],
      careers: ['Product designer', 'UX / UI designer', 'Fashion designer', 'Animator', 'Journalist or content strategist'],
      careersHi: ['Product designer', 'UX / UI designer', 'Fashion designer', 'Animator', 'Journalist या content strategist'],
      why: 'You may enjoy visual thinking, storytelling, making things and communicating ideas. Design and media reward curiosity, practice and a strong portfolio.',
      whyHi: 'आपको visual thinking, storytelling, चीज़ें बनाना और ideas communicate करना पसंद हो सकता है। Design और media में curiosity, practice और मज़बूत portfolio मायने रखता है।',
      uncertainties: 'Portfolio quality matters, and some routes are competitive. Career paths can be less linear than medicine or engineering, so building experience early helps.',
      uncertaintiesHi: 'Portfolio quality मायने रखती है, और कुछ routes competitive हैं। Career paths medicine या engineering से कम linear हो सकते हैं, इसलिए जल्दी experience बनाना मदद करता है।',
      alternatives: 'Architecture, marketing, communication, or education if you want creative work with a more structured route.',
      alternativesHi: 'Architecture, marketing, communication, या education — अगर creative काम के साथ ज़्यादा structured route चाहिए।'
    },
    {
      id: 'law', name: 'Law, Policy & Public Life', nameHi: 'कानून, पॉलिसी और पब्लिक लाइफ', icon: '⚖',
      tags: ['law', 'social impact', 'communication', 'political science', 'history', 'english'],
      streams: ['Humanities', 'Commerce', 'Science'],
      goals: ['Choosing a course', 'Exploring careers', 'Entrance exams', 'Studying abroad'],
      degrees: ['BA LLB (Hons)', 'BBA LLB', 'BA in Political Science or Public Policy', 'LLB after graduation'],
      degreesHi: ['BA LLB (Hons)', 'BBA LLB', 'Political Science या Public Policy में BA', 'Graduation के बाद LLB'],
      careers: ['Lawyer', 'Policy analyst', 'Compliance professional', 'Civil services', 'Legal journalist'],
      careersHi: ['Lawyer', 'Policy analyst', 'Compliance professional', 'Civil services', 'Legal journalist'],
      why: 'You may enjoy debate, reading, reasoning and questions of fairness. Law and policy connect well with communication, history and social impact interests.',
      whyHi: 'आपको debate, reading, reasoning और fairness से जुड़े सवाल पसंद हो सकते हैं। Law और policy communication, history और social impact की रुचि से जुड़ते हैं।',
      uncertainties: 'Law requires sustained reading and clear writing. Entrance exams and competitive internships matter, and early careers can be demanding.',
      uncertaintiesHi: 'Law में लगातार reading और साफ writing ज़रूरी है। Entrance exams और competitive internships मायने रखते हैं, और शुरुआती career demanding हो सकता है।',
      alternatives: 'Public policy, journalism, civil services, or compliance and risk roles if you want law-adjacent work.',
      alternativesHi: 'Public policy, journalism, civil services, या compliance और risk roles — अगर law से जुड़ा काम चाहिए।'
    },
    {
      id: 'engineering', name: 'Core Engineering & Applied Sciences', nameHi: 'कोर इंजीनियरिंग और अप्लाइड साइंसेज़', icon: '⚙',
      tags: ['engineering', 'physics', 'mathematics', 'practical', 'technology', 'chemistry'],
      streams: ['Science', 'Engineering'],
      goals: ['Choosing a course', 'Exploring careers', 'Entrance exams'],
      degrees: ['B.Tech / B.E. in Mechanical, Civil, Electrical or Electronics', 'Integrated M.Tech', 'B.Sc. in Physics or Applied Sciences'],
      degreesHi: ['Mechanical, Civil, Electrical या Electronics में B.Tech / B.E.', 'Integrated M.Tech', 'Physics या Applied Sciences में B.Sc.'],
      careers: ['Design engineer', 'Manufacturing engineer', 'Infrastructure and energy roles', 'Research and development'],
      careersHi: ['Design engineer', 'Manufacturing engineer', 'Infrastructure और energy roles', 'Research और development'],
      why: 'You may like understanding how physical systems work, building things and applying maths and science to real problems. Core engineering keeps several industries open.',
      whyHi: 'आपको physical systems कैसे काम करते हैं, चीज़ें बनाना और maths व science को real problems पर लगाना पसंद हो सकता है। Core engineering कई industries के options खुले रखता है।',
      uncertainties: 'Branch choice matters for career direction. Some roles are site-based or require further specialisation. Check placement and internship support carefully.',
      uncertaintiesHi: 'Career direction के लिए branch का चुनाव मायने रखता है। कुछ roles site-based होते हैं या आगे specialisation चाहिए। Placement और internship support ध्यान से देखें।',
      alternatives: 'Computer science, product design, architecture, or engineering management if you want more digital or design-led work.',
      alternativesHi: 'Computer science, product design, architecture, या engineering management — अगर ज़्यादा digital या design-led काम चाहिए।'
    },
    {
      id: 'social', name: 'Psychology, Education & Social Impact', nameHi: 'साइकोलॉजी, एजुकेशन और सोशल इम्पैक्ट', icon: '◎',
      tags: ['social impact', 'psychology', 'sociology', 'empathy', 'communication', 'teaching', 'research'],
      streams: ['Humanities', 'Science', 'Commerce'],
      goals: ['Choosing a course', 'Exploring careers', 'Skill building'],
      degrees: ['BA Psychology', 'BA Sociology', 'B.Ed. after graduation', 'BSW / MSW in Social Work'],
      degreesHi: ['BA Psychology', 'BA Sociology', 'Graduation के बाद B.Ed.', 'Social Work में BSW / MSW'],
      careers: ['Counsellor', 'Educator', 'Social researcher', 'NGO programme lead', 'Human resources'],
      careersHi: ['Counsellor', 'Educator', 'Social researcher', 'NGO programme lead', 'Human resources'],
      why: 'You may be good at listening, understanding people and wanting to make a difference. This pathway connects empathy and communication to several stable career routes.',
      whyHi: 'आप listening, लोगों को समझने और बदलाव लाने में अच्छे हो सकते हैं। यह pathway empathy और communication को कई stable career routes से जोड़ता है।',
      uncertainties: 'Some roles need a postgraduate degree or licence. Salaries vary widely, and field experience is important. Check the specific requirements for counselling or teaching.',
      uncertaintiesHi: 'कुछ roles के लिए postgraduate degree या licence चाहिए। Salaries अलग-अलग होती हैं, और field experience ज़रूरी है। Counselling या teaching की specific requirements देखें।',
      alternatives: 'Public health, law and policy, journalism, or human resources if you want people-centred work in another setting.',
      alternativesHi: 'Public health, law और policy, journalism, या human resources — अगर people-centred काम किसी और setting में चाहिए।'
    },
    {
      id: 'environment', name: 'Environment, Sustainability & Agriculture', nameHi: 'पर्यावरण, सस्टेनेबिलिटी और कृषि', icon: '❧',
      tags: ['environment', 'biology', 'geography', 'chemistry', 'social impact', 'research'],
      streams: ['Science', 'Humanities', 'Commerce'],
      goals: ['Choosing a course', 'Exploring careers', 'Skill building', 'Studying abroad'],
      degrees: ['B.Sc. Environmental Science', 'B.Sc. Agriculture', 'BA Geography', 'Environmental engineering'],
      degreesHi: ['B.Sc. Environmental Science', 'B.Sc. Agriculture', 'BA Geography', 'Environmental engineering'],
      careers: ['Environmental analyst', 'Sustainability consultant', 'Conservation specialist', 'Agri-tech roles', 'ESG analyst'],
      careersHi: ['Environmental analyst', 'Sustainability consultant', 'Conservation specialist', 'Agri-tech roles', 'ESG analyst'],
      why: 'You may care about nature, climate and long-term impact. This pathway combines science, policy and field work, and is growing with sustainability roles.',
      whyHi: 'आप nature, climate और long-term impact की परवाह करते होंगे। यह pathway science, policy और field work को जोड़ता है, और sustainability roles के साथ बढ़ रहा है।',
      uncertainties: 'Some roles are project-based or need a postgraduate degree. The sector is growing but uneven, so research specific employers and government schemes.',
      uncertaintiesHi: 'कुछ roles project-based होते हैं या postgraduate degree चाहिए। Sector बढ़ रहा है लेकिन uneven है, इसलिए specific employers और government schemes research करें।',
      alternatives: 'Civil engineering, public policy, urban planning, or science communication if you want environmental work through another route.',
      alternativesHi: 'Civil engineering, public policy, urban planning, या science communication — अगर environmental काम दूसरे रास्ते से चाहिए।'
    }
  ];

  let state = loadState();
  let currentLang = state.profile.language || 'en-IN';
  let recognition = null;
  let isListening = false;
  let pendingVoice = null;
  let confirmTimer = null;

  function defaultState() {
    return {
      profile: {
        name: '',
        educationLevel: '',
        stream: '',
        interests: [],
        strengths: [],
        subjects: [],
        goal: '',
        constraints: { budget: '', location: '', time: '', note: '', completed: false },
        language: 'en-IN'
      },
      conversation: { history: [], completed: false },
      pathways: [],
      tasks: [],
      milestones: [],
      progress: 0,
      recommendationMode: 'none',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  function mergeState(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    const out = { ...base, ...saved };
    out.profile = { ...base.profile, ...(saved.profile || {}) };
    out.profile.constraints = { ...base.profile.constraints, ...((saved.profile && saved.profile.constraints) || {}) };
    out.conversation = { ...base.conversation, ...(saved.conversation || {}) };
    out.pathways = Array.isArray(saved.pathways) ? saved.pathways : [];
    out.tasks = Array.isArray(saved.tasks) ? saved.tasks : [];
    out.milestones = Array.isArray(saved.milestones) ? saved.milestones : [];
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return mergeState(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Could not save locally. Storage may be full.');
    }
  }

  function t(key) {
    const lang = LANGUAGES[currentLang] || LANGUAGES['en-IN'];
    return (lang.strings && lang.strings[key]) || LANGUAGES['en-IN'].strings[key] || key;
  }

  function q(key) {
    const lang = LANGUAGES[currentLang] || LANGUAGES['en-IN'];
    return (lang.questions && lang.questions[key]) || LANGUAGES['en-IN'].questions[key] || key;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (s) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s];
    });
  }

  function addDays(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function setLanguage(lang) {
    if (!LANGUAGES[lang]) return;
    currentLang = lang;
    state.profile.language = lang;
    saveState();
    applyLanguage();
    if (recognition) recognition.lang = LANGUAGES[lang].speech;
  }

  function applyLanguage() {
    const select = document.getElementById('languageSelect');
    if (select) select.value = currentLang;
    const title = document.getElementById('voiceTitle');
    if (title) title.innerHTML = t('headlineHtml');
    const stageSub = document.getElementById('stageSub');
    if (stageSub) stageSub.textContent = t('stageSub');
    const status = document.getElementById('voiceStatus');
    if (status && !isListening) status.textContent = t('status');
    const hint = document.getElementById('voiceHint');
    if (hint) hint.textContent = t('hint');
    const heardLabel = document.getElementById('heardLabel');
    if (heardLabel) heardLabel.textContent = t('heard');
    const confirmText = document.querySelector('.confirm-bar > span');
    if (confirmText) confirmText.textContent = t('confirm');
    const typed = document.getElementById('typedInput');
    if (typed) typed.placeholder = t('typedPlaceholder');
    const pathwayTitle = document.getElementById('pathwayTitle');
    if (pathwayTitle && !state.pathways.length) pathwayTitle.textContent = t('pathwayTitle');
    const pathwaySub = document.getElementById('pathwaySub');
    if (pathwaySub) pathwaySub.textContent = t('pathwaySub');
    const journeyTitle = document.getElementById('journeyTitle');
    if (journeyTitle) journeyTitle.textContent = t('journeyTitle');
    const journeySub = document.querySelector('.journey-head p');
    if (journeySub) journeySub.textContent = t('journeySub');
    const engineBadge = document.querySelector('.engine-badge');
    if (engineBadge) engineBadge.textContent = t('ruleBased');
    renderDashboard();
  }

  function switchTab(tab) {
    document.querySelectorAll('.view').forEach(function (view) { view.classList.remove('active'); });
    document.querySelectorAll('.nav-btn').forEach(function (btn) { btn.classList.toggle('active', btn.dataset.tab === tab); });
    const view = document.getElementById(tab === 'journey' ? 'journeyView' : 'voiceView');
    if (view) view.classList.add('active');
    if (tab === 'journey') renderDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      const status = document.getElementById('voiceStatus');
      if (status) status.textContent = t('unsupported');
      return;
    }
    recognition = new SR();
    recognition.lang = LANGUAGES[currentLang].speech;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 3;

    recognition.onstart = function () {
      isListening = true;
      const btn = document.getElementById('micBtn');
      if (btn) btn.classList.add('listening');
      const status = document.getElementById('voiceStatus');
      if (status) status.textContent = t('listening');
    };

    recognition.onresult = function (event) {
      let interim = '';
      let finalText = '';
      let confidence = 0;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalText += result[0].transcript;
          confidence = Math.max(confidence, result[0].confidence || 0);
        } else {
          interim += result[0].transcript;
        }
      }
      const heard = document.getElementById('heardText');
      if (interim && heard) heard.textContent = interim + '…';
      if (finalText.trim()) handleVoiceFinal(finalText.trim(), confidence);
    };

    recognition.onerror = function (event) {
      isListening = false;
      const btn = document.getElementById('micBtn');
      if (btn) btn.classList.remove('listening');
      const status = document.getElementById('voiceStatus');
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        if (status) status.textContent = t('denied');
        speak(t('denied'));
      } else if (event.error === 'no-speech') {
        if (status) status.textContent = t('noSpeech');
        speak(t('noSpeech'));
      } else if (event.error === 'audio-capture') {
        if (status) status.textContent = 'No microphone found. Please check your device.';
      } else if (event.error === 'network') {
        if (status) status.textContent = 'Speech recognition needs a network connection. Please try again or type below.';
      } else {
        if (status) status.textContent = 'I had trouble hearing that. Please try again or type below.';
      }
    };

    recognition.onend = function () {
      isListening = false;
      const btn = document.getElementById('micBtn');
      if (btn) btn.classList.remove('listening');
    };
  }

  async function toggleListening() {
    if (!recognition) initRecognition();
    if (!recognition) {
      const status = document.getElementById('voiceStatus');
      if (status) status.textContent = t('unsupported');
      return;
    }
    if (isListening) {
      recognition.stop();
      return;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    hideConfirm();
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { noiseSuppression: true, echoCancellation: true, autoGainControl: true }
        });
        stream.getTracks().forEach(function (track) { track.stop(); });
      }
    } catch (e) {
      const status = document.getElementById('voiceStatus');
      if (status) status.textContent = t('denied');
      speak(t('denied'));
      return;
    }
    try {
      recognition.lang = LANGUAGES[currentLang].speech;
      recognition.start();
    } catch (e) {
      try { recognition.stop(); } catch (ignore) {}
      setTimeout(function () {
        try { recognition.start(); } catch (ignore) {}
      }, 250);
    }
  }

  function handleVoiceFinal(text, confidence) {
    if (!text) return;
    pendingVoice = { text: text, confidence: confidence };
    const heard = document.getElementById('heardText');
    if (heard) heard.textContent = text;
    const bar = document.getElementById('confirmBar');
    if (bar) bar.classList.add('show');
    const status = document.getElementById('voiceStatus');
    if (status) status.textContent = t('confirm');
    clearTimeout(confirmTimer);
    if (confidence >= 0.86) {
      confirmTimer = setTimeout(function () { confirmHeard(true); }, 1800);
    } else {
      speak(t('confirm'));
    }
  }

  function hideConfirm() {
    clearTimeout(confirmTimer);
    const bar = document.getElementById('confirmBar');
    if (bar) bar.classList.remove('show');
  }

  function confirmHeard(yes) {
    hideConfirm();
    if (!pendingVoice) return;
    const text = pendingVoice.text;
    pendingVoice = null;
    if (yes) {
      processAnswer(text, 'voice');
    } else {
      const status = document.getElementById('voiceStatus');
      if (status) status.textContent = t('repeat');
      speak(t('repeat'));
      const typed = document.getElementById('typedInput');
      if (typed) typed.focus();
    }
  }

  function sendTyped(event) {
    if (event) event.preventDefault();
    const input = document.getElementById('typedInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    hideConfirm();
    const heard = document.getElementById('heardText');
    if (heard) heard.textContent = text;
    processAnswer(text, 'typed');
  }

  function startSample(text) {
    hideConfirm();
    const heard = document.getElementById('heardText');
    if (heard) heard.textContent = text;
    processAnswer(text, 'sample');
  }

  function detectLanguage(text) {
    if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
    const hinglish = /\b(kya|kaise|chahiye|padhai|padhna|videsh|mein|hai|nahi|batao|mujhe|mera|meri|karna|sakta|accha)\b/i;
    return hinglish.test(text) ? 'hi-IN' : currentLang;
  }

  function getNextStep() {
    const p = state.profile;
    if (!p.educationLevel) return 'educationLevel';
    if (p.educationLevel === 'School') return 'clarifyEducation';
    const senior = /Class (11|12)/.test(p.educationLevel) || p.educationLevel === 'College';
    if (senior && !p.stream) return 'stream';
    if (!p.interests.length) return 'interests';
    if (!p.strengths.length) return 'strengths';
    if (!p.subjects.length) return 'subjects';
    if (!p.goal) return 'goal';
    if (!p.constraints.completed) return 'constraints';
    return 'ready';
  }

  function askQuestion(step, shouldSpeak) {
    const question = q(step);
    addMessage('assistant', question);
    const status = document.getElementById('voiceStatus');
    if (status) status.textContent = question;
    if (shouldSpeak !== false) speak(question);
  }

  function addMessage(role, text) {
    state.conversation.history.push({ role: role, text: text, at: new Date().toISOString() });
    if (state.conversation.history.length > 60) state.conversation.history = state.conversation.history.slice(-60);
    saveState();
    renderChat();
  }

  function renderChat() {
    const log = document.getElementById('chatLog');
    if (!log) return;
    const history = state.conversation.history.slice(-16);
    if (!history.length) {
      log.innerHTML = '';
      return;
    }
    log.innerHTML = history.map(function (msg) {
      return '<div class="chat-msg ' + (msg.role === 'user' ? 'user' : 'assistant') + '">' +
        '<span class="msg-label">' + (msg.role === 'user' ? 'You' : 'VoicePath') + '</span>' +
        escapeHtml(msg.text) + '</div>';
    }).join('');
    log.scrollTop = log.scrollHeight;
  }

  function captureOpportunistic(text) {
    const p = state.profile;
    if (!p.educationLevel) {
      const edu = parseEducation(text);
      if (edu && edu.value) p.educationLevel = edu.value;
    }
    if (!p.stream && /\b(science|commerce|humanities|arts|engineering|medical|computer science)\b/i.test(text)) {
      const stream = parseStream(text);
      if (stream) p.stream = stream;
    }
    if (!p.interests.length) {
      const interests = matchLibrary(text, INTEREST_LIBRARY);
      if (interests.length) p.interests = interests;
    }
    if (!p.strengths.length && /\b(good at|strong at|strength|i am good|i'm good)\b/i.test(text)) {
      const strengths = matchLibrary(text, STRENGTH_LIBRARY);
      if (strengths.length) p.strengths = strengths;
    }
    if (!p.subjects.length && /\b(subject|subjects|i like|i enjoy|favourite|favorite)\b/i.test(text)) {
      const subjects = matchLibrary(text, SUBJECT_LIBRARY);
      if (subjects.length) p.subjects = subjects;
    }
    if (!p.goal && /\b(want to|goal|help with|planning|interested in studying|study abroad|entrance|scholarship)\b/i.test(text)) {
      const goal = parseGoal(text);
      if (goal) p.goal = goal;
    }
  }

  function processAnswer(text, source) {
    const detected = detectLanguage(text);
    if (detected === 'hi-IN' && currentLang !== 'hi-IN') setLanguage('hi-IN');
    addMessage('user', text);

    if (state.conversation.completed) {
      if (isCorrection(text)) {
        handleCorrection(text);
      } else {
        const msg = t('completed');
        addMessage('assistant', msg);
        speak(msg);
      }
      return;
    }

    if (isCorrection(text)) {
      handleCorrection(text);
      return;
    }

    const stepBefore = getNextStep();
    captureOpportunistic(text);
    let step = getNextStep();
    let handled = false;

    // If the answer already filled the question we just asked (and maybe more),
    // count it as understood and move on instead of re-parsing it for the next step.
    if (step !== stepBefore && stepBefore !== 'ready') {
      handled = true;
      step = null;
    }

    if (step === null) {
      // already handled by opportunistic capture
    } else if (step === 'educationLevel' || step === 'clarifyEducation') {
      const edu = parseEducation(text);
      if (edu && edu.value) {
        state.profile.educationLevel = edu.value;
        handled = true;
        if (edu.needsClass) {
          saveState();
          askQuestion('clarifyEducation');
          return;
        }
      }
    } else if (step === 'stream') {
      const stream = parseStream(text);
      if (stream) {
        state.profile.stream = stream;
        handled = true;
      }
    } else if (step === 'interests') {
      const interests = matchLibrary(text, INTEREST_LIBRARY);
      if (interests.length) {
        state.profile.interests = interests;
        handled = true;
      }
    } else if (step === 'strengths') {
      const strengths = matchLibrary(text, STRENGTH_LIBRARY);
      if (strengths.length) {
        state.profile.strengths = strengths;
        handled = true;
      }
    } else if (step === 'subjects') {
      const subjects = matchLibrary(text, SUBJECT_LIBRARY);
      if (subjects.length) {
        state.profile.subjects = subjects;
        handled = true;
      }
    } else if (step === 'goal') {
      const goal = parseGoal(text);
      if (goal) {
        state.profile.goal = goal;
        handled = true;
      }
    } else if (step === 'constraints') {
      state.profile.constraints = parseConstraints(text);
      handled = true;
    } else if (step === 'ready') {
      completeGuidance();
      return;
    }

    if (!handled) {
      const again = getNextStep();
      const msg = t('clarify') + ' ' + q(again === 'ready' ? 'constraints' : again);
      addMessage('assistant', msg);
      const status = document.getElementById('voiceStatus');
      if (status) status.textContent = msg;
      speak(msg);
      return;
    }

    saveState();
    renderDashboard();
    const next = getNextStep();
    if (next === 'ready') {
      completeGuidance();
    } else {
      askQuestion(next);
    }
  }

  function isCorrection(text) {
    return /^\s*(actually|i meant|correction|change|sorry|no,? i|galat|nahi,? main)/i.test(text);
  }

  function handleCorrection(text) {
    let changed = false;
    const edu = parseEducation(text);
    if (edu && edu.value) {
      state.profile.educationLevel = edu.value;
      changed = true;
    }
    const stream = parseStream(text);
    if (stream && /stream|science|commerce|humanities|arts|engineering|medical/i.test(text)) {
      state.profile.stream = stream;
      changed = true;
    }
    const interests = matchLibrary(text, INTEREST_LIBRARY);
    if (interests.length) {
      state.profile.interests = interests;
      changed = true;
    }
    const strengths = matchLibrary(text, STRENGTH_LIBRARY);
    if (strengths.length) {
      state.profile.strengths = strengths;
      changed = true;
    }
    const subjects = matchLibrary(text, SUBJECT_LIBRARY);
    if (subjects.length) {
      state.profile.subjects = subjects;
      changed = true;
    }
    const goal = parseGoal(text);
    if (goal && /goal|want to|help with|course|career|abroad|exam|scholarship/i.test(text)) {
      state.profile.goal = goal;
      changed = true;
    }
    if (/budget|location|time|constraint|no constraint/i.test(text)) {
      state.profile.constraints = parseConstraints(text);
      changed = true;
    }
    saveState();
    renderDashboard();
    if (changed) {
      const msg = t('correction');
      addMessage('assistant', msg);
      speak(msg);
      if (state.conversation.completed) {
        completeGuidance(true);
      } else {
        const next = getNextStep();
        if (next !== 'ready') askQuestion(next);
        else completeGuidance();
      }
    } else {
      const msg = currentLang === 'hi-IN'
        ? 'कृपया बताइए क्या बदलना है — class, stream, interest, strength, subject, goal या constraint?'
        : 'What would you like to change — your class, stream, interests, strengths, subjects, goal or constraints?';
      addMessage('assistant', msg);
      speak(msg);
    }
  }

  function parseEducation(text) {
    const lower = text.toLowerCase();
    const m = lower.match(/(?:class|std|standard|grade)\s*(9|10|11|12)/) || lower.match(/\b(9|10|11|12)(?:th|st|nd|rd)?\b/);
    if (m) return { value: 'Class ' + m[1] };
    if (/\b(college|university|graduation|undergrad|degree|btech|b\.tech|bcom|bba|bsc|ba)\b/.test(lower)) return { value: 'College' };
    if (/\b(school)\b/.test(lower)) return { value: 'School', needsClass: true };
    return null;
  }

  function parseStream(text) {
    const lower = text.toLowerCase();
    if (/\b(science|pcm|pcb|physics|chemistry|biology)\b/.test(lower)) return 'Science';
    if (/\b(commerce|accounts|business studies|economics)\b/.test(lower)) return 'Commerce';
    if (/\b(humanities|arts|history|political science|psychology|sociology)\b/.test(lower)) return 'Humanities';
    if (/\b(engineering|btech|b\.tech)\b/.test(lower)) return 'Engineering';
    if (/\b(medical|mbbs|neet)\b/.test(lower)) return 'Medical';
    if (/\b(computer science|cse|bca)\b/.test(lower)) return 'Computer Science';
    if (/\b(business|bba|bcom)\b/.test(lower)) return 'Business';
    return null;
  }

  function containsSynonym(text, synonym) {
    const escaped = synonym.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|\\b)' + escaped + '(s|es)?(\\b|$)', 'i').test(text);
  }

  function matchLibrary(text, library) {
    const found = [];
    library.forEach(function (item) {
      if (item.synonyms.some(function (syn) { return containsSynonym(text, syn); })) {
        found.push(item.label);
      }
    });
    return Array.from(new Set(found));
  }

  function parseGoal(text) {
    const goals = matchLibrary(text, GOAL_LIBRARY);
    if (goals.indexOf('Studying abroad') !== -1) return 'Studying abroad';
    if (goals.indexOf('Scholarships') !== -1) return 'Scholarships';
    if (goals.indexOf('Entrance exams') !== -1) return 'Entrance exams';
    return goals.length ? goals[0] : null;
  }

  function parseConstraints(text) {
    const lower = text.toLowerCase();
    const c = { budget: '', location: '', time: '', note: text.trim(), completed: true };
    if (/\b(low|tight|limited|affordable|budget|financial)\b/.test(lower)) c.budget = 'Budget-sensitive';
    else if (/\b(moderate|middle)\b/.test(lower)) c.budget = 'Moderate';
    else if (/\b(flexible|no constraint|any budget|not sure)\b/.test(lower)) c.budget = 'Flexible';
    if (/\b(home|near|local|same city|stay at home)\b/.test(lower)) c.location = 'Prefer home city';
    else if (/\b(metro|big city|city)\b/.test(lower)) c.location = 'Open to metro cities';
    else if (/\b(abroad|outside india|foreign)\b/.test(lower)) c.location = 'Open to abroad';
    if (/\b(1 year|one year|this year|urgent|next year)\b/.test(lower)) c.time = '1 year';
    else if (/\b(2 year|two year)\b/.test(lower)) c.time = '2 years';
    else if (/\b(flexible|no rush|plenty of time)\b/.test(lower)) c.time = 'Flexible';
    if (/\b(no constraint|no constraints|nothing|none)\b/.test(lower)) {
      c.budget = 'Flexible';
      c.location = 'Flexible';
      c.time = 'Flexible';
    }
    return c;
  }

  function recommendPathways() {
    const p = state.profile;
    const signals = [].concat(p.interests, p.strengths, p.subjects).map(function (s) { return s.toLowerCase(); });
    const stream = (p.stream || '').toLowerCase();
    return PATHWAYS.map(function (path) {
      let score = 0;
      const matched = [];
      path.tags.forEach(function (tag) {
        const hit = signals.some(function (signal) { return signal.indexOf(tag) !== -1 || tag.indexOf(signal) !== -1; });
        if (hit) {
          score += 2;
          matched.push(tag);
        }
      });
      if (stream && path.streams.some(function (s) { return stream.indexOf(s.toLowerCase()) !== -1 || s.toLowerCase().indexOf(stream) !== -1; })) {
        score += 2;
        matched.push(p.stream);
      }
      if (p.goal && path.goals && path.goals.indexOf(p.goal) !== -1) {
        score += 2;
        matched.push('Goal: ' + p.goal);
      }
      return Object.assign({}, path, { score: score, matched: Array.from(new Set(matched)) });
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
  }

  function completeGuidance(isUpdate) {
    const pathways = recommendPathways();
    const strongMatch = pathways.some(function (p) { return p.score >= 4; });
    state.recommendationMode = strongMatch ? 'matched' : 'exploratory';
    state.pathways = pathways.map(function (p) {
      return Object.assign({}, p, { exploredAt: new Date().toISOString() });
    });
    state.conversation.completed = true;
    generatePlan(pathways, strongMatch);
    saveState();
    renderPathways();
    renderDashboard();
    const msg = strongMatch ? t('ready') : t('readyExploratory');
    addMessage('assistant', msg);
    speak(msg);
    if (isUpdate) showToast('Your plan has been updated.');
  }

  function generatePlan(pathways, strongMatch) {
    const top = pathways[0];
    const topName = top ? top.name : 'your shortlisted direction';
    const p = state.profile;
    state.tasks = [
      { id: 'task-1', title: strongMatch ? 'Shortlist 3 courses in ' + topName : 'Shortlist 3 courses to explore', description: 'Compare course structure, eligibility and official deadlines.', due: addDays(7), completed: false, category: 'Explore' },
      { id: 'task-2', title: 'Check entrance exams and eligibility', description: 'Use official exam and university websites. Do not rely only on social media.', due: addDays(14), completed: false, category: 'Verify' },
      { id: 'task-3', title: 'Talk to one student or professional', description: 'Ask about the day-to-day work, study load and what they wish they knew earlier.', due: addDays(21), completed: false, category: 'Connect' },
      { id: 'task-4', title: 'Build one small project or portfolio piece', description: 'A small project helps you test your interest and gives you something concrete to discuss.', due: addDays(30), completed: false, category: 'Build' },
      { id: 'task-5', title: 'Review scholarships and financial options', description: 'Check official scholarship portals and each university\'s financial aid page.', due: addDays(45), completed: false, category: 'Fund' }
    ];
    if (p.goal === 'Studying abroad') {
      state.tasks.push({ id: 'task-6', title: 'Check English-test and student-visa requirements', description: 'Verify accepted English tests, visa steps and proof-of-funds rules on official websites.', due: addDays(35), completed: false, category: 'Abroad' });
    }
    if (p.goal === 'Entrance exams') {
      state.tasks.push({ id: 'task-7', title: 'Register for relevant entrance exams', description: 'Check official exam dates, eligibility and registration windows.', due: addDays(20), completed: false, category: 'Exams' });
    }
    if (p.goal === 'Scholarships') {
      state.tasks.push({ id: 'task-8', title: 'Shortlist 3 verified scholarships', description: 'Use official government, university or trusted scholarship portals only.', due: addDays(25), completed: false, category: 'Fund' });
    }
    state.milestones = [
      { title: 'Course shortlist complete', date: addDays(14), done: false },
      { title: 'Entrance exam plan ready', date: addDays(30), done: false },
      { title: 'Project or portfolio started', date: addDays(60), done: false },
      { title: 'Application and scholarship review', date: addDays(90), done: false }
    ];
    updateProgress();
  }

  function updateProgress() {
    const total = state.tasks.length;
    const done = state.tasks.filter(function (task) { return task.completed; }).length;
    state.progress = total ? Math.round((done / total) * 100) : 0;
  }

  function renderPathways() {
    const grid = document.getElementById('pathwayGrid');
    const title = document.getElementById('pathwayTitle');
    if (!grid) return;
    if (!state.pathways.length) {
      if (title) title.textContent = t('pathwayTitle');
      grid.innerHTML = '<div class="empty-card"><div class="empty-icon">◇</div><h3>Start with a conversation</h3><p>Answer a few questions and you\'ll see multiple pathways that match your interests, strengths and subjects.</p></div>';
      return;
    }
    if (title) title.textContent = state.recommendationMode === 'exploratory' ? 'Exploratory directions to consider' : t('pathwayTitle');
    grid.innerHTML = state.pathways.map(function (path) {
      const isHi = currentLang === 'hi-IN';
      const name = isHi && path.nameHi ? path.nameHi : path.name;
      const why = isHi && path.whyHi ? path.whyHi : path.why;
      const uncertainty = isHi && path.uncertaintiesHi ? path.uncertaintiesHi : path.uncertainties;
      const alternatives = isHi && path.alternativesHi ? path.alternativesHi : path.alternatives;
      const degrees = isHi && path.degreesHi ? path.degreesHi : path.degrees;
      const matchText = path.matched && path.matched.length
        ? 'Matches: ' + path.matched.slice(0, 3).join(' · ')
        : 'Exploratory match';
      return '<article class="pathway-card">' +
        '<div class="pathway-top"><div class="pathway-icon">' + escapeHtml(path.icon) + '</div><div><h3>' + escapeHtml(name) + '</h3><div class="match">' + escapeHtml(matchText) + '</div></div></div>' +
        '<div class="pathway-tags">' + degrees.slice(0, 3).map(function (d) { return '<span class="tag">' + escapeHtml(d) + '</span>'; }).join('') + '</div>' +
        '<div class="pathway-block"><b>Why it might fit</b>' + escapeHtml(why) + '</div>' +
        '<div class="pathway-block"><b>Keep in mind</b>' + escapeHtml(uncertainty) + '</div>' +
        '<div class="pathway-block"><b>Alternatives</b>' + escapeHtml(alternatives) + '</div>' +
        '<div class="pathway-foot"><span>Illustrative, not a guarantee</span><button onclick="switchTab(\'journey\')">View plan →</button></div>' +
        '</article>';
    }).join('');
  }

  function renderDashboard() {
    const p = state.profile;
    const name = p.name || t('student');
    const avatar = document.getElementById('profileAvatar');
    if (avatar) avatar.textContent = name.charAt(0).toUpperCase();
    const nameEl = document.getElementById('profileName');
    if (nameEl) nameEl.textContent = name;
    const eduEl = document.getElementById('profileEducation');
    if (eduEl) eduEl.textContent = p.educationLevel ? (p.educationLevel + (p.stream ? ' · ' + p.stream : '')) : t('educationNotSet');
    const streamEl = document.getElementById('profileStream');
    if (streamEl) streamEl.textContent = p.stream || t('notSet');
    const goalEl = document.getElementById('profileGoal');
    if (goalEl) goalEl.textContent = p.goal || t('notSet');
    const constraintsEl = document.getElementById('profileConstraints');
    if (constraintsEl) constraintsEl.textContent = formatConstraints(p.constraints);

    renderChips('profileInterests', p.interests);
    renderChips('profileStrengths', p.strengths);

    const explored = document.getElementById('exploredList');
    if (explored) {
      if (!state.pathways.length) {
        explored.innerHTML = '<p class="muted">' + escapeHtml(t('noPathways')) + '</p>';
      } else {
        explored.innerHTML = state.pathways.map(function (path) {
          const isHi = currentLang === 'hi-IN';
          return '<div class="explored-item"><div class="mini-icon">' + escapeHtml(path.icon) + '</div><div><strong>' + escapeHtml(isHi && path.nameHi ? path.nameHi : path.name) + '</strong><span>Explored ' + escapeHtml(formatDate(path.exploredAt)) + '</span></div></div>';
        }).join('');
      }
    }

    const taskList = document.getElementById('taskList');
    if (taskList) {
      if (!state.tasks.length) {
        taskList.innerHTML = '<p class="muted">' + escapeHtml(t('noTasks')) + '</p>';
      } else {
        taskList.innerHTML = state.tasks.map(function (task) {
          return '<div class="task-item ' + (task.completed ? 'done' : '') + '">' +
            '<button class="task-check" onclick="toggleTask(\'' + task.id + '\')" aria-label="Mark task complete">' + (task.completed ? '✓' : '') + '</button>' +
            '<div class="task-copy"><strong>' + escapeHtml(task.title) + '</strong><span>' + escapeHtml(task.category) + ' · due ' + escapeHtml(formatDate(task.due)) + '</span></div>' +
            '</div>';
        }).join('');
      }
    }

    const taskCount = document.getElementById('taskCount');
    if (taskCount) {
      const done = state.tasks.filter(function (task) { return task.completed; }).length;
      taskCount.textContent = state.tasks.length ? done + ' / ' + state.tasks.length + ' done' : '0 tasks';
    }

    const milestoneList = document.getElementById('milestoneList');
    if (milestoneList) {
      if (!state.milestones.length) {
        milestoneList.innerHTML = '<p class="muted">' + escapeHtml(t('noMilestones')) + '</p>';
      } else {
        milestoneList.innerHTML = state.milestones.map(function (m, index) {
          return '<div class="timeline-item ' + (index > 0 ? 'future' : '') + '"><div class="timeline-dot"></div><div class="timeline-copy"><strong>' + escapeHtml(m.title) + '</strong><span>' + escapeHtml(formatDate(m.date)) + '</span></div></div>';
        }).join('');
      }
    }

    const progress = state.progress || 0;
    const ring = document.getElementById('progressRing');
    if (ring) ring.style.background = 'conic-gradient(var(--teal) ' + (progress * 3.6) + 'deg, rgba(255,255,255,.08) ' + (progress * 3.6) + 'deg)';
    const progressValue = document.getElementById('progressValue');
    if (progressValue) progressValue.textContent = progress + '%';
    const progressBadge = document.getElementById('progressBadge');
    if (progressBadge) progressBadge.textContent = progress + '%';
    const progressTitle = document.getElementById('progressTitle');
    if (progressTitle) progressTitle.textContent = state.tasks.length ? t('progressReady') : t('progressWaiting');
    const progressText = document.getElementById('progressText');
    if (progressText) progressText.textContent = state.tasks.length ? t('progressReadyText') : t('progressWaitingText');

    const nextActionText = document.getElementById('nextActionText');
    if (nextActionText) {
      const next = state.tasks.find(function (task) { return !task.completed; });
      nextActionText.textContent = next ? next.title : t('nextStart');
    }
    const pathwayCount = document.getElementById('pathwayCount');
    if (pathwayCount) pathwayCount.textContent = String(state.pathways.length);
  }

  function renderChips(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!items || !items.length) {
      el.innerHTML = '<span class="muted-chip">' + escapeHtml(t('notSet')) + '</span>';
      return;
    }
    el.innerHTML = items.map(function (item) { return '<span class="chip">' + escapeHtml(item) + '</span>'; }).join('');
  }

  function formatConstraints(c) {
    if (!c || !c.completed) return t('notSet');
    const parts = [];
    if (c.budget) parts.push(c.budget);
    if (c.location) parts.push(c.location);
    if (c.time) parts.push(c.time);
    if (!parts.length && c.note) parts.push(c.note);
    return parts.length ? parts.join(' · ') : 'No specific constraints';
  }

  function toggleTask(id) {
    const task = state.tasks.find(function (item) { return item.id === id; });
    if (!task) return;
    task.completed = !task.completed;
    updateProgress();
    saveState();
    renderDashboard();
    if (task.completed) showToast('Task completed. Progress updated.');
  }

  function openEditProfile() {
    const p = state.profile;
    document.getElementById('editName').value = p.name || '';
    document.getElementById('editEducation').value = p.educationLevel || '';
    document.getElementById('editStream').value = p.stream || '';
    document.getElementById('editGoal').value = p.goal || '';
    document.getElementById('editInterests').value = p.interests.join(', ');
    document.getElementById('editStrengths').value = p.strengths.join(', ');
    document.getElementById('editSubjects').value = p.subjects.join(', ');
    document.getElementById('editConstraints').value = p.constraints.note || formatConstraints(p.constraints);
    document.getElementById('editModal').classList.add('show');
  }

  function closeEditProfile() {
    document.getElementById('editModal').classList.remove('show');
  }

  function saveProfile(event) {
    if (event) event.preventDefault();
    const p = state.profile;
    p.name = document.getElementById('editName').value.trim();
    p.educationLevel = document.getElementById('editEducation').value;
    p.stream = document.getElementById('editStream').value.trim();
    p.goal = document.getElementById('editGoal').value.trim();
    p.interests = splitList(document.getElementById('editInterests').value);
    p.strengths = splitList(document.getElementById('editStrengths').value);
    p.subjects = splitList(document.getElementById('editSubjects').value);
    const constraintText = document.getElementById('editConstraints').value.trim();
    p.constraints = parseConstraints(constraintText || 'no constraints');
    saveState();
    closeEditProfile();
    renderDashboard();
    if (state.conversation.completed) completeGuidance(true);
    showToast('Profile saved.');
  }

  function splitList(value) {
    return value.split(',').map(function (item) { return item.trim(); }).filter(Boolean);
  }

  function resetAll() {
    if (!window.confirm('Start over? This will clear your profile, tasks and progress from this browser.')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    currentLang = 'en-IN';
    pendingVoice = null;
    hideConfirm();
    applyLanguage();
    renderChat();
    renderDashboard();
    renderPathways();
    const heard = document.getElementById('heardText');
    if (heard) heard.textContent = 'Your words will appear here.';
    addMessage('assistant', t('welcome'));
    askQuestion(getNextStep(), false);
    switchTab('voice');
    showToast('Started over.');
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGES[currentLang].speech;
    utterance.rate = 0.98;
    utterance.pitch = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(function (voice) { return voice.lang === utterance.lang; }) ||
      voices.find(function (voice) { return voice.lang.indexOf(utterance.lang.split('-')[0]) === 0; });
    if (preferred) utterance.voice = preferred;
    window.speechSynthesis.speak(utterance);
  }

  function init() {
    applyLanguage();
    initRecognition();
    renderChat();
    renderDashboard();
    renderPathways();
    if (!state.conversation.history.length) {
      addMessage('assistant', t('welcome'));
      const step = getNextStep();
      if (step !== 'ready') askQuestion(step, false);
    } else if (state.conversation.completed) {
      renderPathways();
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = function () {};
    }
  }

  window.switchTab = switchTab;
  window.setLanguage = setLanguage;
  window.toggleListening = toggleListening;
  window.confirmHeard = confirmHeard;
  window.sendTyped = sendTyped;
  window.startSample = startSample;
  window.toggleTask = toggleTask;
  window.openEditProfile = openEditProfile;
  window.closeEditProfile = closeEditProfile;
  window.saveProfile = saveProfile;
  window.resetAll = resetAll;

  document.addEventListener('DOMContentLoaded', init);
})();
