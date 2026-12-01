import type { Language } from "../shared/safety";

export interface AllergenItem {
  id: string;
  name: Record<Language, string>;
  category: Record<Language, string>;
  summary: Record<Language, string>;
  hiddenNames: Record<Language, string[]>;
  commonFoods: Record<Language, string[]>;
  sampleQuestion: Record<Language, string>;
}

export interface SymptomTier {
  level: "mild" | "moderate" | "severe";
  label: Record<Language, string>;
  badgeText: Record<Language, string>;
  summary: Record<Language, string>;
  signs: Record<Language, string[]>;
  action: Record<Language, string>;
}

export interface LabelExample {
  id: string;
  title: Record<Language, string>;
  rule: Record<Language, string>;
  explanation: Record<Language, string>;
  sampleLines: Record<Language, string[]>;
}

export const WELCOME_MESSAGE: Record<Language, string> = {
  en: "Welcome to AllergyCare AI! I am your food allergy assistant. Ask me anything about food allergens, symptoms, prevention, and food safety.",
  ar: "مرحبًا بك في AllergyCare AI! أنا مساعدك التثقيفي لحساسية الطعام. اسألني أي شيء عن مسببات حساسية الطعام، والأعراض، والوقاية، وسلامة الغذاء.",
};

export const UI_COPY = {
  en: {
    brand: "AllergyCare AI",
    nav: {
      assistant: "Assistant",
      allergens: "Big 9 Allergens",
      symptoms: "Symptoms",
      prevention: "Label Guide",
    },
    emergencyCta: "Emergency Guide",
    languageLabel: "Language",
    clearChat: "New Chat",
    referencesLine: "WHO · FDA · FARE · Educational Reference",
    disclaimerLine:
      "Educational guidance based on WHO, FDA, and FARE. Not a substitute for medical diagnosis, testing, or treatment.",
    inputPlaceholder:
      "Ask about food allergens, symptoms, reading labels, or prevention in English or Arabic...",
    send: "Send",
    sending: "Responding",
    stop: "Stop",
    suggestedTitle: "Common Questions",
    sidebarTitle: "Clinical Quick Topics",
    sidebarSubtitle: "Select any topic to ask AllergyCare AI directly.",
    emergencyBannerTitle: "EMERGENCY GUIDANCE · SEEK IMMEDIATE CARE",
    emergencyBannerBody:
      "Severe allergic symptoms require urgent medical care. Call local emergency services (911 / 999 / 112) immediately and use prescribed epinephrine according to your Emergency Action Plan. Do not delay treatment while chatting.",
    openActionPlan: "View Action Plan",
    askAssistant: "Ask Assistant",
    searchAllergens: "Filter allergens or hidden ingredients...",
    noAllergensFound: "No matching allergens found.",
    hiddenIngredientsLabel: "Common Hidden Names",
    commonSourcesLabel: "Typical Food Sources",
    allergyVsIntoleranceTitle: "Food Allergy vs. Food Intolerance",
    allergyVsIntoleranceSub:
      "Understanding why an immune-mediated food allergy differs fundamentally from a digestive intolerance.",
  },
  ar: {
    brand: "AllergyCare AI",
    nav: {
      assistant: "المساعد الذكي",
      allergens: "المسببات التسعة",
      symptoms: "الأعراض",
      prevention: "قراءة الملصقات",
    },
    emergencyCta: "دليل الطوارئ",
    languageLabel: "اللغة",
    clearChat: "محادثة جديدة",
    referencesLine: "WHO · FDA · FARE · مرجع تثقيفي طبي",
    disclaimerLine:
      "معلومات تثقيفية مستندة إلى WHO وFDA وFARE. لا تُغني عن التشخيص الطبي أو استشارة الطبيب المختص.",
    inputPlaceholder:
      "اسأل عن مسببات الحساسية، الأعراض، قراءة ملصقات الطعام، أو الوقاية بالعربية أو الإنجليزية...",
    send: "إرسال",
    sending: "جارٍ الرد",
    stop: "إيقاف",
    suggestedTitle: "أسئلة شائعة",
    sidebarTitle: "مواضيع طبية سريعة",
    sidebarSubtitle: "اختر أي موضوع لطرحه مباشرة على المساعد التثقيفي.",
    emergencyBannerTitle: "إرشادات طوارئ · اطلب الرعاية الفورية",
    emergencyBannerBody:
      "الأعراض التحسسية الشديدة تتطلب تدخلًا طبيًا عاجلًا. اتصل بخدمات الطوارئ فورًا (999 / 911 / 112) واستخدم حقنة الإبينفرين الموصوفة وفق خطة الطوارئ الخاصة بك. لا تؤخر العلاج بالاستمرار في المحادثة.",
    openActionPlan: "عرض خطة الطوارئ",
    askAssistant: "اسأل المساعد",
    searchAllergens: "ابحث عن مسبب حساسية أو مكون خفي...",
    noAllergensFound: "لم يتم العثور على مسببات مطابقة.",
    hiddenIngredientsLabel: "أسماء خفية شائعة على الملصقات",
    commonSourcesLabel: "مصادر غذائية شائعة",
    allergyVsIntoleranceTitle: "حساسية الطعام مقابل عدم تحمل الطعام",
    allergyVsIntoleranceSub:
      "فهم الفرق الجوهري بين التفاعل المناعي لحساسية الطعام والاضطراب الهضمي لعدم التحمل.",
  },
} as const;

export const QUICK_PROMPTS: {
  id: string;
  category: Record<Language, string>;
  label: Record<Language, string>;
  prompt: Record<Language, string>;
}[] = [
  {
    id: "what-is-allergy",
    category: { en: "Basics", ar: "الأساسيات" },
    label: {
      en: "Food allergy vs. food intolerance",
      ar: "الفرق بين حساسية الطعام وعدم التحمل",
    },
    prompt: {
      en: "What is a food allergy, and how is it different from food intolerance?",
      ar: "ما هي حساسية الطعام، وما الفرق بينها وبين عدم تحمل الطعام؟",
    },
  },
  {
    id: "big-nine",
    category: { en: "Allergens", ar: "المسببات" },
    label: {
      en: "The 9 major food allergens (FDA)",
      ar: "أشهر 9 مسببات لحساسية الطعام",
    },
    prompt: {
      en: "What are the 9 major food allergens recognized by the FDA, and which hidden names should I watch for?",
      ar: "ما هي مسببات حساسية الطعام التسعة الرئيسية المعتمدة عالميًا وما الأسماء الخفية لها؟",
    },
  },
  {
    id: "anaphylaxis-signs",
    category: { en: "Symptoms", ar: "الأعراض" },
    label: {
      en: "Warning signs of anaphylaxis",
      ar: "علامات التحذير للصدمة التحسسية",
    },
    prompt: {
      en: "What are the warning signs of anaphylaxis compared to mild or moderate allergic symptoms?",
      ar: "ما هي علامات التحذير من الحساسية المفرطة (التأق) مقارنة بالأعراض الخفيفة والمتوسطة؟",
    },
  },
  {
    id: "label-reading",
    category: { en: "Prevention", ar: "الوقاية" },
    label: {
      en: "How to read food ingredient labels safely",
      ar: "كيف أقرأ ملصقات مكونات الطعام بأمان",
    },
    prompt: {
      en: "How do I read food ingredient labels to avoid hidden allergens and cross-contact?",
      ar: "كيف أقرأ ملصقات المكونات الغذائية لتجنب مسببات الحساسية الخفية والتلوث المتبادل؟",
    },
  },
  {
    id: "cross-contact",
    category: { en: "Food Safety", ar: "سلامة الغذاء" },
    label: {
      en: "Preventing cross-contact at home & dining out",
      ar: "منع التلوث المتبادل في المنزل والمطاعم",
    },
    prompt: {
      en: "What are practical ways to prevent allergen cross-contact in the kitchen and when dining out?",
      ar: "ما هي الطرق العملية لمنع التلوث المتبادل بمسببات الحساسية في المطبخ وعند تناول الطعام بالخارج؟",
    },
  },
];

export const BIG_NINE_ALLERGENS: AllergenItem[] = [
  {
    id: "milk",
    name: { en: "Milk", ar: "الحليب ومشتقاته" },
    category: { en: "Dairy Protein", ar: "بروتين الألبان" },
    summary: {
      en: "Immune reaction to cow's milk proteins (casein and whey). Distinct from lactose intolerance, which is digestive.",
      ar: "استجابة مناعية لبروتينات حليب البقر (الكازين ومصل اللبن)، وتختلف تمامًا عن عدم تحمل اللاكتوز الهضمي.",
    },
    hiddenNames: {
      en: ["Casein", "Caseinate", "Whey", "Lactalbumin", "Ghee", "Curds", "Nougat"],
      ar: ["الكازين (Casein)", "مصل اللبن (Whey)", "لاكتالبومين", "السمن الحيواني", "النوغا"],
    },
    commonFoods: {
      en: ["Baked goods", "Cheese & butter", "Cream sauces", "Processed meats", "Chocolate"],
      ar: ["المخبوزات", "الأجبان والزبدة", "الصلصات الكريمية", "اللحوم المصنعة", "الشوكولاتة"],
    },
    sampleQuestion: {
      en: "How do I avoid hidden cow's milk proteins on food labels, and how is milk allergy different from lactose intolerance?",
      ar: "كيف أتجنب بروتينات الحليب الخفية في الملصقات الغذائية وما الفرق بين حساسية الحليب وعدم تحمل اللاكتوز؟",
    },
  },
  {
    id: "eggs",
    name: { en: "Eggs", ar: "البيض" },
    category: { en: "Avian Protein", ar: "بروتين البيض" },
    summary: {
      en: "Triggered by proteins found primarily in egg whites, though yolk proteins can also cause reactions.",
      ar: "تحدث بسبب بروتينات موجودة أساسًا في بياض البيض، وقد يسبب الصفار أيضًا تفاعلات تحسسية.",
    },
    hiddenNames: {
      en: ["Albumin", "Globulin", "Lysozyme", "Ovalbumin", "Ovomucoid", "Lecithin (if egg-derived)"],
      ar: ["الألبومين", "الليزوزيم", "أوفالبومين", "أوفوموكويد", "الليسيثين المشتق من البيض"],
    },
    commonFoods: {
      en: ["Mayonnaise", "Meringue", "Fresh pasta", "Marshmallows", "Baked glazes"],
      ar: ["المايونيز", "المعكرونة الطازجة", "المخبوزات المدهونة", "المارشميلو", "الحلويات"],
    },
    sampleQuestion: {
      en: "What hidden ingredient names indicate eggs on food labels?",
      ar: "ما هي الأسماء الخفية التي تشير إلى وجود البيض في ملصقات الطعام؟",
    },
  },
  {
    id: "peanuts",
    name: { en: "Peanuts", ar: "الفول السوداني" },
    category: { en: "Legume", ar: "بقوليات" },
    summary: {
      en: "A legume growing underground that is one of the most frequent causes of severe, persistent allergic reactions.",
      ar: "نوع من البقوليات ينمو تحت الأرض ويُعد من أكثر المسببات شيوعًا للتفاعلات التحسسية الشديدة.",
    },
    hiddenNames: {
      en: ["Arachis oil", "Groundnuts", "Monkey nuts", "Lupin (possible cross-reactivity)", "Mandelonas"],
      ar: ["زيت الأراكيس", "المكسرات الأرضية", "دقيق الفول السوداني", "الترمس (تفاعل متصالب محتمل)"],
    },
    commonFoods: {
      en: ["Nut butters", "Asian & African sauces", "Chili thickeners", "Candy bars", "Baked goods"],
      ar: ["زبدة الفول السوداني", "الصلصات الآسيوية والإفريقية", "ألواح الحلوى", "المخبوزات"],
    },
    sampleQuestion: {
      en: "How can I prevent accidental peanut exposure and recognize severe peanut reactions?",
      ar: "كيف يمكنني الوقاية من التعرض العرضي للفول السوداني والتعرف على أعراضه الشديدة؟",
    },
  },
  {
    id: "tree-nuts",
    name: { en: "Tree Nuts", ar: "المكسرات الشجرية" },
    category: { en: "Tree Seeds & Nuts", ar: "مكسرات الأشجار" },
    summary: {
      en: "Includes almonds, walnuts, cashews, pistachios, pecans, hazelnuts, Brazil nuts, and macadamia nuts.",
      ar: "تشمل اللوز والجوز والكاجو والفستق الحلبي والبقان والبندق والمكاديميا.",
    },
    hiddenNames: {
      en: ["Marzipan", "Praline", "Gianduja", "Nut meal / flour", "Mortadella (pistachios)"],
      ar: ["المرزبان", "البرالين", "الجاندوجا", "دقيق المكسرات", "زيوت المكسرات المعصورة على البارد"],
    },
    commonFoods: {
      en: ["Pesto", "Granola", "Plant-based milks", "Pastries", "Salads & dressings"],
      ar: ["صلصة البيستو", "الجرانولا", "الحليب النباتي", "المعجنات", "السلطات"],
    },
    sampleQuestion: {
      en: "Which nuts count as FDA tree nuts, and is coconut or nutmeg included?",
      ar: "ما هي المكسرات المصنفة كمكسرات شجرية وما مدى خطورة التلوث المتبادل بينها؟",
    },
  },
  {
    id: "fish",
    name: { en: "Fish", ar: "الأسماك" },
    category: { en: "Finned Fish", ar: "أسماك زعنفية" },
    summary: {
      en: "Includes salmon, tuna, cod, halibut, and tilapia; often develops in adulthood and persists lifelong.",
      ar: "تشمل السلمون والتونة والقد والبلطي، وقد تظهر في البلوغ وتستمر مدى الحياة.",
    },
    hiddenNames: {
      en: ["Anchovy paste", "Surimi", "Fish gelatin", "Worcestershire sauce", "Caesar dressing"],
      ar: ["معجون الأنشوجة", "السوريمي", "جيلاتين السمك", "صلصة ورشستر", "صلصة السيزر"],
    },
    commonFoods: {
      en: ["Caesar salads", "Fish sauce", "Imitation crab", "Broths & bouillon", "Tapenade"],
      ar: ["سلطة السيزر", "صلصة السمك", "السلطعون المقلد", "المرق الجاهز"],
    },
    sampleQuestion: {
      en: "Where does fish hide in unexpected foods like sauces and dressings?",
      ar: "أين يمكن أن يختبئ السمك في الأطعمة والصلصات غير المتوقعة؟",
    },
  },
  {
    id: "shellfish",
    name: { en: "Shellfish", ar: "المحار والقشريات" },
    category: { en: "Crustaceans", ar: "قشريات" },
    summary: {
      en: "Crustacean shellfish (shrimp, crab, lobster) require mandatory allergen labeling under FDA law and often cause severe reactions.",
      ar: "تشمل القشريات كالروبيان والسرطان والكركند وتخضع لإلزامية التصريح على الملصقات، وغالبًا ما تسبب أعراضًا شديدة.",
    },
    hiddenNames: {
      en: ["Glucosamine (shellfish-derived)", "Chitin", "Krill oil", "Seafood flavoring", "Bouillabaisse"],
      ar: ["الجلوكوزامين المشتق من القشريات", "زيت الكريل", "نكهات المأكولات البحرية", "المرق البحري"],
    },
    commonFoods: {
      en: ["Paella & jambalaya", "Stir-fry sauces", "Fried foods (shared oil)", "Surimi"],
      ar: ["أطباق الباييا", "صلصات القلي الآسيوية", "الأطعمة المقلية في زيت مشترك"],
    },
    sampleQuestion: {
      en: "What is the difference between crustacean shellfish and mollusks for food allergies?",
      ar: "ما الفرق بين القشريات والرخويات في حساسية الطعام، وكيف أتجنب التلوث بالزيت المشترك؟",
    },
  },
  {
    id: "wheat",
    name: { en: "Wheat", ar: "القمح" },
    category: { en: "Cereal Grain", ar: "حبوب" },
    summary: {
      en: "An immune reaction to wheat proteins. Different from celiac disease (autoimmune gluten enteropathy) and gluten intolerance.",
      ar: "تفاعل مناعي تجاه بروتينات القمح، وتختلف عن مرض السيلياك المناعي الذاتي أو عدم تحمل الغلوتين.",
    },
    hiddenNames: {
      en: ["Semolina", "Spelt", "Kamut", "Farro", "Seitan", "Couscous", "Bulgur", "Triticale"],
      ar: ["السميد", "الحنطة (Spelt)", "الفريك والبرغل", "الكسكس", "السيطان", "نشا القمح"],
    },
    commonFoods: {
      en: ["Bread & pasta", "Soy sauce", "Gravies & soups", "Processed meats", "Licorice"],
      ar: ["الخبز والمعكرونة", "صلصة الصويا التقليدية", "المرق والشوربات المكثفة", "اللحوم المصنعة"],
    },
    sampleQuestion: {
      en: "How is wheat allergy different from celiac disease, and is 'gluten-free' always wheat-free?",
      ar: "ما الفرق بين حساسية القمح ومرض السيلياك، وهل كل منتج خالٍ من الغلوتين آمن لحساسية القمح؟",
    },
  },
  {
    id: "soy",
    name: { en: "Soy", ar: "فول الصويا" },
    category: { en: "Legume", ar: "بقوليات" },
    summary: {
      en: "Common in infants and young children, though many outgrow it. Found widely in processed foods and plant-based proteins.",
      ar: "شائعة لدى الرضع والأطفال وقد يتجاوزها الكثيرون مع النمو، وتوجد بكثرة في الأغذية المصنعة.",
    },
    hiddenNames: {
      en: ["Edamame", "Tofu", "Tempeh", "Miso", "Tamari", "Textured vegetable protein (TVP)"],
      ar: ["الإدامامي", "التوفو", "الميسو", "صلصة التاماري", "البروتين النباتي المركب (TVP)"],
    },
    commonFoods: {
      en: ["Asian cuisine", "Baked goods", "Infant formulas", "Canned tuna broth", "Energy bars"],
      ar: ["المأكولات الآسيوية", "المخبوزات", "ألواح الطاقة", "بعض أنواع التونة المعلبة"],
    },
    sampleQuestion: {
      en: "Are highly refined soybean oil and soy lecithin usually tolerated or avoided in soy allergy?",
      ar: "كيف أتعامل مع زيت الصويا المكرر وليسيثين الصويا في حالة حساسية الصويا؟",
    },
  },
  {
    id: "sesame",
    name: { en: "Sesame", ar: "السمسم" },
    category: { en: "Seed", ar: "بذور" },
    summary: {
      en: "Added as the 9th FDA major food allergen under the FASTER Act. Widely present in Middle Eastern, Mediterranean, and baked foods.",
      ar: "أُضيف تاسع مسبب رئيسي معتمد لدى FDA، وينتشر بكثرة في المخبوزات والأطباق الشرق أوسطية والمتوسطية.",
    },
    hiddenNames: {
      en: ["Tahini", "Halva", "Gomashio", "Sesamol", "Benne / Gingelly", "Til"],
      ar: ["الطحينة", "الحلاوة الطحينية", "زيت السمسم", "السيمسمول", "بذور الجنجل"],
    },
    commonFoods: {
      en: ["Hummus & baba ganoush", "Burger buns & bagels", "Falafel", "Za'atar blends", "Granola"],
      ar: ["الحمص والمتبل", "خبز البرجر والبيغل", "الفلافل", "خلطات الزعتر", "الجرانولا"],
    },
    sampleQuestion: {
      en: "How is sesame labeled under current FDA rules, and what foods commonly contain hidden sesame?",
      ar: "كيف يُذكر السمسم على ملصقات الطعام وما أبرز الأطعمة التي تحتويه بشكل خفي؟",
    },
  },
];

export const ALLERGY_VS_INTOLERANCE: {
  aspect: Record<Language, string>;
  allergy: Record<Language, string>;
  intolerance: Record<Language, string>;
}[] = [
  {
    aspect: { en: "Body System Involved", ar: "الجهاز المسؤول" },
    allergy: {
      en: "Immune system (typically IgE antibodies reacting to food proteins).",
      ar: "الجهاز المناعي (عادة عبر أجسام مضادة IgE ضد بروتينات الطعام).",
    },
    intolerance: {
      en: "Digestive system (e.g., lack of lactase enzyme to break down lactose).",
      ar: "الجهاز الهضمي (مثل نقص إنزيم اللاكتاز لهضم سكر الحليب).",
    },
  },
  {
    aspect: { en: "Trigger Amount", ar: "الكمية المحفزة" },
    allergy: {
      en: "Even microscopic trace amounts or cross-contact can trigger a reaction.",
      ar: "حتى الكميات الضئيلة جدًا أو التلوث المتبادل قد تثير تفاعلًا.",
    },
    intolerance: {
      en: "Usually dose-dependent; small portions may be tolerated without symptoms.",
      ar: "يعتمد غالبًا على الكمية؛ فقد يتحمل الشخص كميات صغيرة دون أعراض.",
    },
  },
  {
    aspect: { en: "Symptom Onset", ar: "سرعة ظهور الأعراض" },
    allergy: {
      en: "Typically rapid — minutes up to 2 hours after exposure.",
      ar: "سريع عادةً — من دقائق وحتى ساعتين بعد التعرض.",
    },
    intolerance: {
      en: "Often gradual — 30 minutes to several hours later.",
      ar: "تدريجي غالبًا — من 30 دقيقة إلى عدة ساعات بعد الأكل.",
    },
  },
  {
    aspect: { en: "Life-Threatening Risk", ar: "الخطورة على الحياة" },
    allergy: {
      en: "Can cause severe anaphylaxis requiring immediate epinephrine and emergency care.",
      ar: "قد يسبب صدمة تحسسية (تأق) تهدد الحياة وتتطلب إبينفرين ورعاية طارئة.",
    },
    intolerance: {
      en: "Uncomfortable digestive symptoms, but does not cause anaphylaxis.",
      ar: "يسبب انزعاجًا هضيًا لكنه لا يسبب صدمة تحسسية.",
    },
  },
];

export const SYMPTOM_TIERS: SymptomTier[] = [
  {
    level: "mild",
    label: { en: "Mild Allergic Reaction", ar: "تفاعل تحسسي خفيف" },
    badgeText: { en: "TIER 1 · MONITOR CLOSELY", ar: "المستوى 1 · مراقبة دقيقة" },
    summary: {
      en: "Localized symptoms involving one body system without breathing, throat, or circulation distress.",
      ar: "أعراض موضعية في جهاز واحد دون أي تأثر في التنفس أو الحلق أو الدورة الدموية.",
    },
    signs: {
      en: [
        "A few localized hives (itchy red welts) or mild skin flushing",
        "Mild itching around the mouth or skin",
        "Itchy, watery eyes or mild sneezing / runny nose",
        "Mild nausea or mild stomach discomfort",
      ],
      ar: [
        "بضع بقع من الشرى الموضعي أو احمرار خفيف في الجلد",
        "حكة خفيفة حول الفم أو في الجلد",
        "حكة أو تدميع في العينين أو عطاس خفيف وسيلان أنف",
        "غثيان خفيف أو انزعاج بسيط في المعدة",
      ],
    },
    action: {
      en: "Stop eating the suspected food immediately, follow your doctor's Allergy Action Plan, and monitor closely—mild reactions can escalate quickly.",
      ar: "توقف عن تناول الطعام فورًا، واتبع خطة الطوارئ الموصوفة من طبيبك، وراقب الأعراض عن كثب لاحتمال تطورها.",
    },
  },
  {
    level: "moderate",
    label: { en: "Moderate Allergic Reaction", ar: "تفاعل تحسسي متوسط" },
    badgeText: { en: "TIER 2 · ESCALATING RISK", ar: "المستوى 2 · خطر متصاعد" },
    summary: {
      en: "Wider or multi-area symptoms that signal a stronger systemic immune response.",
      ar: "أعراض أوسع انتشارًا أو تشمل أكثر من منطقة وتدل على استجابة مناعية أقوى.",
    },
    signs: {
      en: [
        "Widespread hives spreading across the chest, back, or limbs",
        "Noticeable mild swelling of eyelids or skin away from contact site",
        "Repeated abdominal cramping, vomiting, or diarrhea",
        "Increasing restlessness or feeling unwell across multiple symptoms",
      ],
      ar: [
        "انتشار الشرى على نطاق واسع في الصدر أو الظهر أو الأطراف",
        "تورم ملحوظ في الجفون أو الجلد بعيدًا عن موضع التلامس",
        "تقلصات متكررة في البطن أو قيء أو إسهال",
        "شعور عام بالتوعك مع تعدد الأعراض وتزايدها",
      ],
    },
    action: {
      en: "Follow your physician-prescribed Emergency Action Plan promptly. If two or more body systems are involved or breathing changes, treat as anaphylaxis.",
      ar: "اتبع خطة الطوارئ الطبية فورًا. وإذا شملت الأعراض جهازين أو أكثر أو ظهر أي تغير في التنفس، تعامل معها كحالة تأق طارئة.",
    },
  },
  {
    level: "severe",
    label: { en: "Severe Reaction / Anaphylaxis", ar: "تفاعل شديد / صدمة تحسسية (التأق)" },
    badgeText: { en: "TIER 3 · MEDICAL EMERGENCY", ar: "المستوى 3 · حالة طوارئ طبية" },
    summary: {
      en: "A rapid, life-threatening multi-system reaction affecting breathing, airway, or blood circulation.",
      ar: "تفاعل سريع يهدد الحياة ويؤثر على التنفس أو مجرى الهواء أو ضغط الدم والدورة الدموية.",
    },
    signs: {
      en: [
        "Shortness of breath, wheezing, repetitive coughing, or chest tightness",
        "Swelling of the throat, tongue, or lips; hoarse voice or trouble swallowing",
        "Dizziness, fainting, confusion, pale or bluish skin, weak pulse",
        "Combination of skin hives with vomiting or breathing symptoms",
      ],
      ar: [
        "ضيق أو صعوبة في التنفس، صفير بالصدر، سعال متكرر، أو ضيق بالصدر",
        "تورم الحلق أو اللسان أو الشفاه، بحة في الصوت، أو صعوبة في البلع",
        "دوخة شديدة، إغماء، ارتباك، شحوب أو ازرقاق الجلد، أو ضعف النبض",
        "اجتماع أعراض جلدية (شرى) مع قيء متكرر أو أعراض تنفسية",
      ],
    },
    action: {
      en: "Use prescribed epinephrine immediately according to your Emergency Action Plan and call emergency services (911 / 999 / 112) right away. Do not delay.",
      ar: "استخدم حقنة الإبينفرين الموصوفة فورًا وفق خطة الطوارئ واتصل بالإسعاف والطوارئ دون أي تأخير.",
    },
  },
];

export const LABEL_EXAMPLES: LabelExample[] = [
  {
    id: "contains-statement",
    title: {
      en: "1. Read Both the Ingredient List & 'Contains:' Statement",
      ar: "1. اقرأ قائمة المكونات وعبارة 'يحتوي على' معًا",
    },
    rule: {
      en: "FDA FALCPA & FASTER Act Standard",
      ar: "معيار هيئة الغذاء والدواء (FDA)",
    },
    explanation: {
      en: "Under FDA rules, the 9 major allergens must be declared clearly in plain English—either inside the ingredient list (e.g., 'whey (milk)') or in a dedicated 'Contains' statement immediately below it.",
      ar: "تُلزم القوانين الغذائية بالتصريح الواضح عن المسببات التسعة الرئيسية إما داخل قائمة المكونات أو في عبارة واضحة تبدأ بـ (يحتوي على: ...).",
    },
    sampleLines: {
      en: [
        "INGREDIENTS: Enriched wheat flour, sugar, palm oil, whey (milk), tahini (sesame), soy lecithin.",
        "CONTAINS: WHEAT, MILK, SESAME, SOY.",
      ],
      ar: [
        "المكونات: دقيق قمح مدعم، سكر، زيت نخيل، مصل اللبن (حليب)، طحينة (سمسم)، ليسيثين الصويا.",
        "يحتوي على: القمح، الحليب، السمسم، الصويا.",
      ],
    },
  },
  {
    id: "precautionary-labels",
    title: {
      en: "2. Understand Precautionary Advisory Statements",
      ar: "2. فهم تحذيرات التصنيع المشترك (قد يحتوي على)",
    },
    rule: {
      en: "FARE Cross-Contact Guidance",
      ar: "إرشادات FARE للوقاية من التلوث المتبادل",
    },
    explanation: {
      en: "Phrases like 'May contain peanuts' or 'Processed in a facility that also processes tree nuts' are voluntary advisory warnings. Discuss with your allergist whether to avoid these products.",
      ar: "عبارات مثل (قد يحتوي على آثار فول سوداني) أو (صُنع في منشأة تتعامل مع المكسرات) هي تحذيرات طوعية للتلوث المتبادل، ويُنصح باستشارة طبيبك لتجنبها.",
    },
    sampleLines: {
      en: [
        "MAY CONTAIN: PEANUTS AND TREE NUTS.",
        "MANUFACTURED ON SHARED EQUIPMENT WITH EGGS.",
      ],
      ar: [
        "قد يحتوي على: الفول السوداني والمكسرات الشجرية.",
        "تم التصنيع على خطوط إنتاج مشتركة مع البيض.",
      ],
    },
  },
  {
    id: "every-purchase",
    title: {
      en: "3. Check Labels Every Single Time You Buy",
      ar: "3. افحص الملصق في كل مرة تشتري فيها المنتج",
    },
    rule: {
      en: "WHO & FARE Safety Habit",
      ar: "عادة أمان أساسية (WHO وFARE)",
    },
    explanation: {
      en: "Manufacturers change recipes, suppliers, and shared manufacturing lines without warning. Always re-read the entire ingredient label before serving—even for familiar brands.",
      ar: "قد تغير الشركات المصنعة الوصفات أو خطوط الإنتاج دون إشعار. اقرأ الملصق كاملًا قبل التقديم في كل مرة حتى للمنتجات المعتادة.",
    },
    sampleLines: {
      en: [
        "Triple-check: 1) At the store  2) Putting groceries away  3) Right before eating.",
      ],
      ar: [
        "قاعدة الفحص الثلاثي: 1) عند الشراء  2) عند التخزين في المنزل  3) قبل التقديم مباشرة.",
      ],
    },
  },
];

export const PREVENTION_CHECKLIST: {
  id: string;
  title: Record<Language, string>;
  items: Record<Language, string[]>;
}[] = [
  {
    id: "kitchen",
    title: { en: "Home Kitchen Cross-Contact Prevention", ar: "منع التلوث المتبادل في مطبخ المنزل" },
    items: {
      en: [
        "Wash hands, cutting boards, knives, and counters thoroughly with soap and warm water—hand sanitizer alone does not remove food proteins.",
        "Use dedicated, clearly labeled utensils, toasters, and cookware for allergen-free meals.",
        "Prepare and plate the allergen-free meal first, cover it, and store safe foods on upper pantry shelves.",
      ],
      ar: [
        "اغسل اليدين وألواح التقطيع والأواني جيدًا بالماء الدافئ والصابون، فمعقم اليدين الكحولي وحده لا يزيل بروتينات الطعام.",
        "خصص أدوات طهي ومحمصة خبز منفصلة ومميزة لإعداد الوجبات الخالية من مسببات الحساسية.",
        "حضّر الوجبة الآمنة أولًا وغطِّها جيدًا، واحفظ الأطعمة الآمنة في الأرفف العلوية.",
      ],
    },
  },
  {
    id: "dining",
    title: { en: "Dining Out & Travel Safety", ar: "السلامة في المطاعم وأثناء السفر" },
    items: {
      en: [
        "Inform restaurant staff clearly about your specific food allergies and ask about shared fryers, grills, and sauces.",
        "Carry two unexpired prescribed epinephrine auto-injectors and your written Emergency Action Plan at all times.",
        "Consider carrying a printed chef card listing your allergens in the local language when traveling.",
      ],
      ar: [
        "أبلغ طاقم المطعم بوضوح عن مسببات الحساسية لديك واسأل عن الزيوت والمشاوي المشتركة ومكونات الصلصات.",
        "احمل دائمًا قلمَي إبينفرين موصوفين ساريَي الصلاحية مع نسخة مكتوبة من خطة الطوارئ الطبية.",
        "عند السفر، احمل بطاقة مكتوبة بلغة البلد توضح الأطعمة الممنوعة عليك.",
      ],
    },
  },
];

export const EMERGENCY_STEPS: {
  step: string;
  title: Record<Language, string>;
  detail: Record<Language, string>;
}[] = [
  {
    step: "01",
    title: {
      en: "Recognize Anaphylaxis Immediately",
      ar: "تعرّف على أعراض التأق فورًا",
    },
    detail: {
      en: "Trouble breathing, wheezing, throat tightness, tongue/lip swelling, severe dizziness, fainting, or mild skin symptoms paired with vomiting.",
      ar: "صعوبة التنفس، الصفير، ضيق الحلق، تورم اللسان أو الشفاه، الدوخة الشديدة، الإغماء، أو أعراض جلدية مع قيء.",
    },
  },
  {
    step: "02",
    title: {
      en: "Give Prescribed Epinephrine Right Away",
      ar: "استخدم الإبينفرين الموصوف فورًا",
    },
    detail: {
      en: "Follow the patient's physician-written Emergency Action Plan. Inject into the outer mid-thigh. Do not wait to see if symptoms subside or rely on antihistamines alone.",
      ar: "اتبع خطة الطوارئ المكتوبة من الطبيب، واحقن في العضلة الخارجية لمنتصف الفخذ. لا تنتظر تحسن الأعراض ولا تعتمد على مضادات الهيستامين وحدها.",
    },
  },
  {
    step: "03",
    title: {
      en: "Call Emergency Medical Services Now",
      ar: "اتصل بخدمات الطوارئ الطبية الآن",
    },
    detail: {
      en: "Call 911, 999, 112, or your local emergency number immediately. Tell the dispatcher it is anaphylaxis and epinephrine was given.",
      ar: "اتصل فورًا برقم الطوارئ المحلي (999 / 911 / 112) وأبلغ المسعف بأنها حالة صدمة تحسسية وتم إعطاء الإبينفرين.",
    },
  },
  {
    step: "04",
    title: {
      en: "Position Safely & Monitor Until Help Arrives",
      ar: "الوضعية الآمنة والمراقبة حتى وصول الإسعاف",
    },
    detail: {
      en: "Lie flat with legs raised if dizzy; sit upright if breathing is difficult; or lie on the side if vomiting. Never stand up suddenly. A second dose may be needed per your action plan if symptoms persist.",
      ar: "استلقِ مع رفع الساقين عند الدوخة، أو اجلس منتصبًا عند صعوبة التنفس، أو استلقِ على الجانب عند القيء. تجنب الوقوف فجأة، واتبع خطة الطبيب بشأن الجرعة الثانية.",
    },
  },
];
