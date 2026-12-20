export const dummyCategories = [
  { id: 1, name: 'التصيد الإلكتروني', slug: 'phishing', icon: 'FishHook', description: 'طرق اكتشاف حيل سرقة البيانات والحسابات المصرفية' },
  { id: 2, name: 'حماية الحسابات', slug: 'account-security', icon: 'ShieldCheck', description: 'أفضل الممارسات لإنشاء كلمات مرور وإعداد المصادقة الثنائية' },
  { id: 3, name: 'الخصوصية الرقمية', slug: 'privacy', icon: 'EyeOff', description: 'كيفية تقليل أثرك الرقمي وحماية بياناتك من التتبع' },
  { id: 4, name: 'الاحتيال المالي', slug: 'financial-fraud', icon: 'CreditCard', description: 'الحماية من الرسائل المزيفة وادعاءات الأرباح الوهمية' },
  { id: 5, name: 'مخاطر الذكاء الاصطناعي', slug: 'ai-risks', icon: 'Cpu', description: 'التعامل مع التزييف العميق والتضليل الرقمي' },
  { id: 6, name: 'حماية الأطفال', slug: 'kids-safety', icon: 'Users', description: 'تأمين بيئة تصفح وألعاب آمنة للصغار واليافعين' },
];

export const dummyArticles = [
  {
    id: 1,
    title: 'كيف تكتشف رسائل التصيد الاحتيالي قبل النقر عليها؟',
    slug: 'how-to-detect-phishing',
    categoryId: 1,
    categoryName: 'التصيد الإلكتروني',
    description: 'دليل عملي يحتوي على أهم 5 مؤشرات تكشف بها محاولات الخداع عبر البريد وتطبيقات المحادثة.',
    content: `
      يُعد التصيد الاحتيالي (Phishing) أحد أقدم أساليب الهجوم السيبراني وأكثرها فاعلية، حيث يعتمد المهاجم على أساليب الهندسة الاجتماعية لسرقة كلمات المرور أو أرقام البطاقات الائتمانية.

      ### أهم المؤشرات لاكتشاف روابط التصيد:
      1. **إلحاح زائف أو تهديد مباشر:** (مثال: "حسابك سيُغلق خلال ساعتين!").
      2. **أخطاء إملائية ونحوية غير مألوفة:** غالباً ما تُترجم الرسائل آلياً.
      3. **عنوان النطاق المشبوه:** اختلاف حرف واحد في اسم الموقع (مثل: arnazon بدلاً من amazon).
      4. **طلب بيانات حساسة مباشرة:** المؤسسات الموثوقة لا تطلب الـ OTP أو كلمة السر في رسالة نصية.

      تذكر دائماً: التروي لثوانٍ معدودة قبل النقر هو خط دفاعك الأول.
    `,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop',
    author: 'فريق سند للتوعية',
    publishedAt: '2025-05-10',
    readTime: '4 دقائق',
    status: 'published'
  },
  {
    id: 2,
    title: 'المصادقة الثنائية (2FA): درعك المنيع ضد سرقة الحسابات',
    slug: 'importance-of-2fa',
    categoryId: 2,
    categoryName: 'حماية الحسابات',
    description: 'لماذا لم تعد كلمة المرور وحدها كافية لتأمين حساباتك الشخصية والمصرفية؟',
    content: `
      حتى لو استخدمت كلمة مرور معقدة تتجاوز 16 خانة، فإن تسربها من أحد المواقع التي سجلت بها يعرضك للخطر. هنا تأتي أهمية خطوة التحقق بخطوتين.

      ### نصائح لتطبيق المصادقة الثنائية:
      - استخدم تطبيقات المصادقة (Authenticator Apps) مثل Google Authenticator أو Microsoft Authenticator بدلاً من رسائل SMS كلما أمكن ذلك.
      - احتفظ بالرموز الاحتياطية (Backup Codes) في مكان غير متصل بالإنترنت.
    `,
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&auto=format&fit=crop',
    author: 'م. فهد التميمي',
    publishedAt: '2025-05-14',
    readTime: '3 دقائق',
    status: 'published'
  },
  {
    id: 3,
    title: 'دليلك للتعامل مع الابتزاز الإلكتروني بحكمة وسرعة',
    slug: 'responding-to-cyber-extortion',
    categoryId: 1,
    categoryName: 'الابتزاز الإلكتروني',
    description: 'خطوات إجرائية ونفسية للتعامل مع المبتزين وحماية نفسك من التهديدات دون الخضوع لمطالبهم.',
    content: `
      عند تعرضك للابتزاز الإلكتروني، القاعدة الذهبية الأولى هي: **لا ترسل أي مبالغ مالية ولا تستجب لمطالب المبتز مطلقاً**؛ فالاستجابة لن توقفه، بل ستجعله يتمادى.

      ### الخطوات الفورية:
      1. احفظ الأدلة وسجل الشاشة والمحادثات قبل أن يحذفها الطرف الآخر.
      2. احظر المبتز وقم بالإبلاغ عن حسابه داخل المنصة.
      3. تواصل مع الجهات الأمنية المتخصصة في مكافحة الجرائم الإلكترونية في بلدك مباشرة.
    `,
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=800&auto=format&fit=crop',
    author: 'فريق سند للتوعية',
    publishedAt: '2025-05-18',
    readTime: '6 دقائق',
    status: 'published'
  }
];

export const dummyQuizzes = [
  {
    id: 1,
    title: 'اختبار كشف التصيد الإلكتروني',
    description: 'هل تستطيع التفريق بين الروابط الآمنة وحيل المتصيدين؟ أجب عن 5 أسئلة لاختبار جاهزيتك.',
    difficulty: 'متوسط',
    timeEstimate: '4 دقائق',
    questionsCount: 3,
    status: 'published',
    questions: [
      {
        id: 101,
        questionText: 'وصلك بريد إلكتروني يدعي أنه من البنك يطلب تحديث بياناتك عبر رابط خلال 24 ساعة، ما الإجراء الصحيح؟',
        options: [
          'الضغط على الرابط وتحديث البيانات فوراً لحماية الحساب',
          'تجاهل الرسالة وحذفها، أو التواصل مع رقم البنك الرسمي للتحقق',
          'إعادة إرسال الرسالة لأصدقائك لتحذيرهم',
          'الرد على البريد وطلب مزيد من الإيضاحات'
        ],
        correctAnswer: 1,
        explanation: 'البنوك والجهات المالية لا تطلب مطلقاً تحديث البيانات الحساسة أو كلمات المرور عبر روابط في البريد الإلكتروني.'
      },
      {
        id: 102,
        questionText: 'أي من الروابط التالية يُعد أكثر اشتباهاً بكونه رابطاً مزيفاً؟',
        options: [
          'https://accounts.google.com/login',
          'https://www.bank-secure-support.top/verify-login',
          'https://store.steampowered.com',
          'https://portal.saand-security.org'
        ],
        correctAnswer: 1,
        explanation: 'استخدام نطاقات مثل .top مع أسماء مركبة مريبة يُعد من أشهر أساليب صفحات التصيد المؤقتة.'
      },
      {
        id: 103,
        questionText: 'ما هي ميزة المصادقة الثنائية (2FA) الأفضل والأكثر أماناً؟',
        options: [
          'الرسائل النصية القصيرة (SMS)',
          'تطبيقات التوثيق (Authenticator Apps) ومفاتيح الأمان الفيزيائية',
          'إرسال رمز التوثيق إلى بريد إلكتروني بديل غير محمي',
          'الاعتماد على سؤال الأمان السري فقط'
        ],
        correctAnswer: 1,
        explanation: 'تطبيقات التوثيق ومفاتيح الأمان لا يمكن اعتراضها بسهولة عبر هجمات تبديل الشريحة (SIM Swap) عكس رسائل الـ SMS.'
      }
    ]
  }
];

export const dummyTips = [
  { id: 1, title: 'احذر رموز التحقق', content: 'لا تشارك رمز التحقق (OTP) الذي يصلك عبر الهاتف مع أي شخص، حتى لو ادعى أنه موظف دعم رسمي.', isActive: true },
  { id: 2, title: 'احرص على التحديث المستمر', content: 'تحديث نظام التشغيل وتطبيقات هاتفك بانتظام يغلق الثغرات الأمنية التي قد يستغلها المخترقون.', isActive: false },
  { id: 3, title: 'مدراء كلمات المرور', content: 'استخدم تطبيقاً آمناً لإدارة كلمات المرور لتوليد كلمات فريدة لكل حساب دون الحاجة لحفظها كلها.', isActive: false }
];

export const dummySources = [
  { id: 1, name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com', category: 'فحص التسريبات', description: 'منصة عالمية موثوقة للتحقق مما إذا كان بريدك الإلكتروني قد تعرض لتسريب بيانات سابق.' },
  { id: 2, name: 'Google Safe Browsing', url: 'https://transparencyreport.google.com/safe-browsing/search', category: 'سلامة التصفح', description: 'خدمة للتحقق مما إذا كانت المواقع مدرجة كمنصات ضارة أو صفحات تصيد احتيالي.' },
  { id: 3, name: 'CISA Security Tips', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories', category: 'أدلة سيبرانية', description: 'إرشادات وأفضل الممارسات المعتمدة دولياً للأفراد والمؤسسات.' }
];
