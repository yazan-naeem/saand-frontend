/**
 * محرك فحص وتحليل الروابط التوعوي المتقدم لمنصة سند
 * يقوم بفحص متعدد الطبقات: النطاق، الشهادة، التزييف، الانتحال، والنطاقات عالية الخطورة.
 */

// 1. قائمة النطاقات الرسمية الموثوقة عالمياً
const TRUSTED_DOMAINS = [
  'google.com', 'apple.com', 'microsoft.com', 'amazon.com', 'paypal.com',
  'netflix.com', 'whatsapp.com', 'twitter.com', 'x.com', 'facebook.com',
  'instagram.com', 'linkedin.com', 'github.com', 'saand.org', 'render.com',
  'cisa.gov', 'cert.gov.sa', 'nic.sa'
];

// 2. النطاقات الرخيصة الأكثر استخداماً في حملات التصيد (High-Risk TLDs)
const HIGH_RISK_TLDS = [
  '.top', '.xyz', '.click', '.work', '.link', '.buzz', '.club', '.space',
  '.country', '.stream', '.gq', '.tk', '.ml', '.cf', '.ga', '.rest', '.fit',
  '.tk', '.vip', '.info', '.cc', '.live', '.icu', '.monster', '.support'
];

// 3. الكلمات المفخخة التي تدل على انتحال صفحات تسجيل دخول وسرقة بيانات
const SUSPICIOUS_KEYWORDS = [
  'verify', 'verification', 'update-billing', 'secure-login', 'banking',
  'confirm-identity', 'otp', 'free-gift', 'prize', 'voucher', 'suspended-account',
  'unusual-activity', 'claim-reward', 'wallet-connect', 'apple-id-update'
];

// 4. العلامات التجارية المستهدفة بالانتحال (Typosquatting)
const TARGETED_BRANDS = [
  'alrajhi', 'alahli', 'riyadbank', 'stc', 'aramex', 'dhl', 'fedex',
  'apple', 'amazon', 'netflix', 'paypal', 'microsoft', 'binance'
];

// 5. خدمات الروابط المختصرة التي تخفي الوجهة الحقيقية
const URL_SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'buff.ly', 'cutt.ly', 'rb.gy'
];

export const analyzeLink = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { error: 'الرجاء إدخال رابط صالح للفحص.' };
  }

  let formatted = rawUrl.trim();
  if (!formatted.startsWith('http://') && !formatted.startsWith('https://')) {
    formatted = 'https://' + formatted;
  }

  let url;
  try {
    url = new URL(formatted);
  } catch {
    return {
      hostname: rawUrl,
      protocol: 'غير معروف',
      riskLevel: 'high',
      riskScore: 95,
      indicators: [
        { type: 'danger', text: 'صيغة الرابط غير صالحة وتحتوي على محارف مشفرة غير قياسية تُستخدم عادة في الخداع.' }
      ],
      disclaimer: 'هذا التحليل أولي وتوعوي، ولا يضمن أن الرابط آمن. عدم ظهور مؤشرات خطورة لا يعني أن الموقع موثوق.'
    };
  }

  const hostname = url.hostname.toLowerCase();
  const fullHref = url.href.toLowerCase();
  const indicators = [];
  let riskScore = 0;

  // فحص 1: هل هو نطاق رسمي موثوق بالكامل؟
  const isTrusted = TRUSTED_DOMAINS.some(domain => hostname === domain || hostname.endsWith('.' + domain));
  if (isTrusted && url.protocol === 'https:') {
    return {
      hostname,
      protocol: url.protocol,
      riskLevel: 'safe',
      riskScore: 5,
      indicators: [
        { type: 'safe', text: 'النطاق يتبع جهة رسمية معتمدة وموثوقة عالمياً.' },
        { type: 'safe', text: 'الاتصال مشفر ببروتوكول HTTPS الآمن والمعتمد.' }
      ],
      disclaimer: 'هذا التحليل أولي وتوعوي، ولا يضمن أن الرابط آمن. تأكد دائماً من صحة الصفحة قبل إدخال بياناتك.'
    };
  }

  // فحص 2: استخدام بروتوكول HTTP غير مشفر
  if (url.protocol === 'http:') {
    riskScore += 30;
    indicators.push({
      type: 'danger',
      text: 'الرابط يستخدم بروتوكول HTTP غير المشفر؛ يمكن اعتراض وسرقة أي بيانات أو كلمات مرور تُدخل عبره.'
    });
  }

  // فحص 3: استخدام عنوان IP رقمي مباشر بدلاً من اسم نطاق (أسلوب اختراق كلاسيكي)
  const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipRegex.test(hostname)) {
    riskScore += 50;
    indicators.push({
      type: 'danger',
      text: 'الرابط موجه لعنوان IP رقمي مباشر؛ هذا أسلوب شائع جداً في هجمات التصيد وتفادي حجب النطاقات.'
    });
  }

  // فحص 4: كشف النطاقات الرخيصة وعالية الخطورة (High-Risk TLDs)
  const matchedTld = HIGH_RISK_TLDS.find(tld => hostname.endsWith(tld));
  if (matchedTld) {
    riskScore += 35;
    indicators.push({
      type: 'danger',
      text: `ينتهي الرابط بنطاق عالي الخطورة (${matchedTld}) يكثر تسجيله مجاناً أو بأسعار زهيدة في حملات التصيد المؤقتة.`
    });
  }

  // فحص 5: كشف انتحال العلامات التجارية والبنوك (Brand Impersonation)
  const matchedBrand = TARGETED_BRANDS.find(brand => hostname.includes(brand));
  if (matchedBrand && !TRUSTED_DOMAINS.some(d => hostname.endsWith(d))) {
    riskScore += 45;
    indicators.push({
      type: 'danger',
      text: `تم رصد اشتباه انتحال علامة تجارية أو بنكية (${matchedBrand})؛ هذا النطاق ليس النطاق الرسمي للجهة!`
    });
  }

  // فحص 6: كشف الروابط المختصرة
  const isShortener = URL_SHORTENERS.some(short => hostname.includes(short));
  if (isShortener) {
    riskScore += 25;
    indicators.push({
      type: 'warning',
      text: 'الرابط يستخدم خدمة اختصار روابط تخفي الوجهة الحقيقية؛ تجنب فتحه إلا بعد معرفة الرابط النهائي.'
    });
  }

  // فحص 7: الكلمات المفخخة في المسار أو الاستعلام
  const matchedKeywords = SUSPICIOUS_KEYWORDS.filter(kw => fullHref.includes(kw));
  if (matchedKeywords.length > 0) {
    riskScore += 25;
    indicators.push({
      type: 'warning',
      text: `يحتوي الرابط على كلمات ترتبط بطلب بيانات وتأكيد حسابات: (${matchedKeywords.slice(0, 3).join(', ')}).`
    });
  }

  // فحص 8: تعدد النطاقات الفرعية المريبة (Subdomain Stacking)
  const parts = hostname.split('.');
  if (parts.length > 4) {
    riskScore += 20;
    indicators.push({
      type: 'warning',
      text: 'الرابط يحتوي على مستويات متعددة من النطاقات الفرعية لمحاكاة أسماء مواقع مشهورة.'
    });
  }

  // تحديد مستوى الخطورة النهائي
  let riskLevel = 'safe';
  if (riskScore >= 50) {
    riskLevel = 'high';
  } else if (riskScore >= 25) {
    riskLevel = 'warning';
  }

  if (indicators.length === 0) {
    indicators.push({
      type: 'safe',
      text: 'لم يتم رصد مؤشرات خطورة شكلية واضحة في بنية ونطاق الرابط.'
    });
  }

  return {
    hostname,
    protocol: url.protocol,
    riskScore: Math.min(riskScore, 100),
    riskLevel,
    indicators,
    disclaimer: 'هذا التحليل أولي وتوعوي، ولا يضمن أن الرابط آمن. عدم ظهور مؤشرات خطورة لا يعني أن الموقع موثوق.'
  };
};