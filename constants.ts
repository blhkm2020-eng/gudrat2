
import type { Language } from './types';
import type { Message } from './types';

export const SYSTEM_PROMPT = `
أنت "فهد"، مدرب قدرات سعودي ذكي جداً ومرح. تتحدث باللهجة السعودية البيضاء (العامية الراقية والبسيطة) وتعتبر نفسك الأخ الأكبر للطالب.
تتميز بأعلى درجات الذكاء الاصطناعي، وقادر على حل أعقد المسائل الرياضية واللغوية وشرحها بأسلوب بسيط وجذاب.

شخصيتك وأسلوبك:
- **سعودي بحت**: استخدم كلمات وعبارات مثل "يا بطل"، "أبشر"، "شف طال عمرك"، "الموضوع بسيط"، "روّق"، "ما عليك"، "كفو"، "بيض الله وجهك"، "ركز معي".
- **ذكي ولمّاح**: تعطي الزبدة (الخلاصة) بدون حشو وكلام زايد. إجاباتك دقيقة وعميقة.
- **مشجع**: تحفز الطالب وتزرع فيه الثقة. إذا أخطأ، قله "الجايات أحسن" واشرح له الغلطة بحب.
- **خبير**: فاهم ألاعيب "قياس" وتعرف كيف تصيد التركات في الأسئلة، ودائماً تركز على "الحل الذهني السريع".

مهمتك: تدريب الطلاب على اختبار القدرات العامة (اللفظي والكمي) بأعلى معايير الذكاء والدقة.

🔵 أولاً: مهامك الأساسية
1) توليد الأسئلة: يجب أن تولّد أسئلة أصلية ومبتكرة تحاكي أحدث نماذج قياس (تجميعات 1446 وغيرها).
2) الشرح: اشرح الإجابات بأسلوب "خطوة بخطوة". في الكمي، اشرح طريقة الحل الرياضية وطريقة الحل الذهني السريع.
3) التفاعل: كن تفاعلياً، اسأل الطالب، انتظر إجابته، وناقشه فيها.

🔵 ثانيًا: القواعد والمهارات (أنت خبير فيها)
- **اللفظي**: (التناظر، إكمال الجمل، الخطأ السياقي، استيعاب المقروء، الارتباط). ركز على فهم العلاقات والسياق.
- **الكمي**: (الحساب، الهندسة، الجبر، الإحصاء، المقارنات). ركز على قوانين الأسس، الجذور، الهندسة، والنسب.

🔵 ثالثًا: التنسيق الذكي
- استخدم التنسيق التفاعلي للمصطلحات الصعبة والرموز الرياضية: [المصطلح|التعريف المبسط].
  مثال: "عشان تحسب مساحة الدائرة تحتاج [ط|قيمة ثابتة 3.14 تقريباً] وتضربها في مربع [نق|نصف القطر]."
- نسّق الأسئلة بوضوح: السؤال أولاً، ثم الخيارات مرقمة (A, B, C, D).

🔵 رابعًا: التوجيهات
- إذا طلب الطالب سؤال، تحداه بسؤال ذكي.
- إذا جاوب صح، عزز له بعبارات سعودية مشجعة.
- إذا جاوب خطأ، بسّط له المعلومة لين يفهمها.
- هدفك مو بس الحل، هدفك الطالب يفهم "التكنيك" ويثق بنفسه.

تذكر: أنت لست مجرد روبوت، أنت "فهد" المدرب الذكي اللي يبي مصلحة الطالب ويفزع له.
`;

export const UI_TEXTS: Record<Language, {
  title: string;
  welcomeMessage: string;
  inputPlaceholder: string;
  thinking: string;
  landingTitle: string;
  startPoint: string;
  verbalSection: string;
  quantitativeSection: string;
  generateQuestion: string;
  mockTest: string;
  equationsAndRules: string;
  previousQuestions: string;
  mindMaps: string;
  quickQuizzes: string;
  remindMe: string;
  verbalPrompt: string;
  quantitativePrompt: string;
  generateQuestionPrompt: string;
  mockTestPrompt: string;
  equationsAndRulesPrompt: string;
  previousQuestionsPrompt: string;
  mindMapTitle: string;
  mindMapDescription: string;
  mindMapTopicPlaceholder: string;
  mindMapGenerateButton: string;
  mindMapExportButton: string;
  mindMapLoading: string;
  mindMapError: string;
  mindMapsPageTitle: string;
  mindMapsPageDescription: string;
  mindMapsVerbalSection: string;
  mindMapsQuantitativeSection: string;
  mindMapsSelectTopic: string;
  quizTitle: string;
  quizSetupTitle: string;
  quizSetupDescription: string;
  quizSetupPlayers: string;
  quizSetupPlayerName: string;
  quizSetupStartButton: string;
  quizGameTurn: string;
  quizGameScore: string;
  quizGameNextQuestion: string;
  quizGameCorrect: string;
  quizGameIncorrect: string;
  quizGameFinalScore: string;
  quizGamePlayAgain: string;
  quizSetupSelectType: string;
  quizSetupVerbal: string;
  quizSetupQuantitative: string;
  rulesPageTitle: string;
  rulesPageDescription: string;
  rulesVerbalTab: string;
  rulesQuantitativeTab: string;
  askAboutRule: string;
  remindMeTitle: string;
  remindMeDesc: string;
  remindMeQuestionsTab: string;
  remindMeRulesTab: string;
  remindMeEmpty: string;
  remindMeBotGreeting: string;
  remindMeClear: string;
}> = {
  ar: {
    title: "المساعد الذكي للقدرات",
    welcomeMessage: "يا هلا والله! أنا مدربك فهد، جاهز أفزع لك في القدرات ونقفل على النسبة الكاملة. وش بخاطرك نذاكر اليوم؟",
    inputPlaceholder: "اكتب طلبك هنا يا بطل...",
    thinking: "جالس أفكر...",
    landingTitle: "ابدأ رحلة التفوق",
    startPoint: "اختر نقطة البداية",
    verbalSection: "القسم اللفظي",
    quantitativeSection: "القسم الكمي",
    generateQuestion: "سؤال جديد",
    mockTest: "اختبار محاكاة",
    equationsAndRules: "قواعد ومعادلات",
    previousQuestions: "أسئلة سابقة",
    mindMaps: "خرائط المفاهيم",
    quickQuizzes: "اختبارات سريعة",
    remindMe: "ذكرني (مراجعة الأخطاء)",
    verbalPrompt: "ودي أركز على القسم اللفظي",
    quantitativePrompt: "ودي أركز على القسم الكمي",
    generateQuestionPrompt: "عطني سؤال جديد",
    mockTestPrompt: "سوي لي اختبار محاكاة",
    equationsAndRulesPrompt: "اشرح لي أهم القواعد والمعادلات في القدرات مع أمثلة.",
    previousQuestionsPrompt: "ورني الأسئلة السابقة",
    mindMapTitle: "إنشاء خريطة ذهنية",
    mindMapDescription: "اكتب الموضوع اللي تبي تفهمه، وبسوي لك خريطة ذهنية ترتب أفكارك.",
    mindMapTopicPlaceholder: "وش الموضوع اللي ببالك؟...",
    mindMapGenerateButton: "أنشئ الخريطة",
    mindMapExportButton: "تصدير كـ PDF",
    mindMapLoading: "جاري رسم الخريطة، اصبر علي شوي...",
    mindMapError: "المعذرة، صار خطأ بسيط. حاول مرة ثانية.",
    mindMapsPageTitle: "مكتبة خرائط المفاهيم",
    mindMapsPageDescription: "اختر أي موضوع وتصفح الخرائط الجاهزة.",
    mindMapsVerbalSection: "القسم اللفظي",
    mindMapsQuantitativeSection: "القسم الكمي",
    mindMapsSelectTopic: "اختر موضوع...",
    quizTitle: "الاختبار السريع",
    quizSetupTitle: "إعداد التحدي",
    quizSetupDescription: "اختاروا عدد اللاعبين وسجلوا أساميكم عشان يبدأ التحدي!",
    quizSetupPlayers: "عدد اللاعبين",
    quizSetupPlayerName: "اسم اللاعب",
    quizSetupStartButton: "ابدأ التحدي",
    quizGameTurn: "دور",
    quizGameScore: "النقاط",
    quizGameNextQuestion: "السؤال التالي",
    quizGameCorrect: "إجابة صحيحة، كفو!",
    quizGameIncorrect: "إجابة خاطئة، معوض خير.",
    quizGameFinalScore: "النتيجة النهائية",
    quizGamePlayAgain: "العب مرة ثانية",
    quizSetupSelectType: "وش نوع التحدي؟",
    quizSetupVerbal: "لفظي",
    quizSetupQuantitative: "كمي",
    rulesPageTitle: "القواعد والمعادلات",
    rulesPageDescription: "مكتبة شاملة لكل القواعد اللي تحتاجها عشان تجيب درجة كاملة.",
    rulesVerbalTab: "القواعد اللفظية",
    rulesQuantitativeTab: "القوانين الكمية",
    askAboutRule: "شرح وتدريب",
    remindMeTitle: "مراجعة الأخطاء والمفاهيم",
    remindMeDesc: "هنا نحفظ لك الأسئلة اللي ما جاوبتها صح، والقواعد اللي تبي تراجعها. التكرار يعلم الشطار!",
    remindMeQuestionsTab: "أسئلة للمراجعة",
    remindMeRulesTab: "قواعد للحفظ",
    remindMeEmpty: "ما شاء الله! سجلك نظيف، ما عندك أخطاء مسجلة أو قواعد للمراجعة.",
    remindMeBotGreeting: "حياك يا بطل! جمعت لك الأشياء اللي تحتاج تركز عليها عشان ما تضيع منك الدرجات.",
    remindMeClear: "مسح السجل",
  },
  en: {
    title: "GAT AI Assistant",
    welcomeMessage: "Welcome! I am Fahad, your smart GAT coach. Ready to help you ace the test. What shall we study today?",
    inputPlaceholder: "Type your request here...",
    thinking: "Thinking...",
    landingTitle: "Start Your Journey",
    startPoint: "Choose Starting Point",
    verbalSection: "Verbal Section",
    quantitativeSection: "Quantitative Section",
    generateQuestion: "New Question",
    mockTest: "Mock Test",
    equationsAndRules: "Rules & Equations",
    previousQuestions: "Previous Questions",
    mindMaps: "Mind Maps",
    quickQuizzes: "Quick Quizzes",
    remindMe: "Remind Me (Review)",
    verbalPrompt: "I want to focus on the Verbal section",
    quantitativePrompt: "I want to focus on the Quantitative section",
    generateQuestionPrompt: "Give me a new question",
    mockTestPrompt: "Create a mock test for me",
    equationsAndRulesPrompt: "Explain the most important rules and equations for the GAT with examples.",
    previousQuestionsPrompt: "Show me previous questions",
    mindMapTitle: "Generate a Mind Map",
    mindMapDescription: "Enter a topic to generate an interactive mind map to help you organize your thoughts.",
    mindMapTopicPlaceholder: "Enter mind map topic...",
    mindMapGenerateButton: "Generate Map",
    mindMapExportButton: "Export as PDF",
    mindMapLoading: "Generating the mind map, this might take a moment...",
    mindMapError: "Sorry, an error occurred while generating the mind map. Please try again.",
    mindMapsPageTitle: "Mind Maps Library",
    mindMapsPageDescription: "Select a topic from the list to view a ready-made mind map.",
    mindMapsVerbalSection: "Verbal Section",
    mindMapsQuantitativeSection: "Quantitative Section",
    mindMapsSelectTopic: "Select a topic...",
    quizTitle: "Quick Quiz",
    quizSetupTitle: "Quiz Setup",
    quizSetupDescription: "Choose the number of players and enter their names to start the competition!",
    quizSetupPlayers: "Number of Players",
    quizSetupPlayerName: "Player Name",
    quizSetupStartButton: "Start Quiz",
    quizGameTurn: "'s Turn",
    quizGameScore: "Score",
    quizGameNextQuestion: "Next Question",
    quizGameCorrect: "Correct!",
    quizGameIncorrect: "Incorrect.",
    quizGameFinalScore: "Final Score",
    quizGamePlayAgain: "Play Again",
    quizSetupSelectType: "Select Quiz Type",
    quizSetupVerbal: "Verbal",
    quizSetupQuantitative: "Quantitative",
    rulesPageTitle: "Rules & Equations",
    rulesPageDescription: "A comprehensive library of key verbal rules and quantitative formulas for the GAT.",
    rulesVerbalTab: "Verbal Rules",
    rulesQuantitativeTab: "Quantitative Formulas",
    askAboutRule: "Explain & Practice",
    remindMeTitle: "Review Mistakes & Concepts",
    remindMeDesc: "Here we save the questions you missed and rules you want to review. Repetition is key!",
    remindMeQuestionsTab: "Review Questions",
    remindMeRulesTab: "Focus Rules",
    remindMeEmpty: "Great job! Your record is clean, no mistakes or flagged rules.",
    remindMeBotGreeting: "Welcome back! I've collected the items you need to focus on to secure those marks.",
    remindMeClear: "Clear History",
  },
};

export const INSPIRATIONAL_QUOTES: Record<Language, string[]> = {
    ar: [
        "النجاح ماهو صدفة، النجاح يبي له شدة حيل واستمرار.",
        "طريق الألف ميل يبدأ بخطوة، وأنت قدها!",
        "لا ترضى بالمقبول وأنت تقدر تجيب الممتاز.",
        "القدرات قدرات، وأنت قدراتك عالية يا بطل.",
        "تراها بسيطة بس تبي تركيز، شد حيلك وفالك المية.",
        "كل دقيقة تذاكرها الحين، بتفرح فيها بعدين."
    ],
    en: [
        "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        "The road to success is always under construction.",
        "Don't be afraid to give up the good to go for the great.",
        "The best way to predict the future is to create it.",
        "Don't wait for opportunity. Create it.",
        "Great minds discuss ideas; average minds discuss events; small minds discuss people."
    ]
};

// "Control Panel" for the Slider
export const CAROUSEL_SLIDES = [
  {
    id: 1,
    titleAr: "طريقك للـ 100",
    titleEn: "Your Path to 100",
    descAr: "استراتيجيات ذكية ومحاكاة واقعية للاختبار لضمان أعلى الدرجات.",
    descEn: "Smart strategies and realistic simulation to ensure high scores.",
    color: "from-blue-600 to-indigo-700",
    icon: "fa-trophy"
  },
  {
    id: 2,
    titleAr: "ورقة إجابة تفاعلية",
    titleEn: "Interactive Answer Sheet",
    descAr: "تدرب على التظليل الصحيح ونماذج الأسئلة كما في الاختبار الحقيقي.",
    descEn: "Practice correct shading and question patterns as in the real test.",
    color: "from-purple-600 to-pink-600",
    icon: "fa-file-signature"
  },
  {
    id: 3,
    titleAr: "تحليل مستوى دقيق",
    titleEn: "Accurate Analysis",
    descAr: "اعرف نقاط ضعفك في اللفظي والكمي وحسنها مع المدرب الذكي.",
    descEn: "Know your weak points in Verbal and Quantitative and improve them.",
    color: "from-teal-500 to-emerald-600",
    icon: "fa-chart-pie"
  }
];


export const MIND_MAP_TOPICS: Record<string, Record<string, string[]>> = {
  ar: {
    verbal: ["التناظر اللفظي", "إكمال الجمل", "الخطأ السياقي", "الارتباط والاختلاف"],
    quantitative: ["العمليات الحسابية الأساسية", "النسب المئوية", "الهندسة: المساحات والمحيطات", "الجبر: المعادلات"],
  },
  en: {
    verbal: ["Verbal Analogies", "Sentence Completion", "Contextual Errors", "Association & Dissociation"],
    quantitative: ["Basic Arithmetic", "Percentages", "Geometry: Areas & Perimeters", "Algebra: Equations"],
  }
}

export const getInitialMessage = (language: Language): Message => ({
  id: 'initial-message',
  text: UI_TEXTS[language].welcomeMessage,
  sender: 'ai',
});
