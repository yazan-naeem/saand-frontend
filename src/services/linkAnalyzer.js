export const analyzeLink = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { error: 'الرجاء إدخال رابط صالح للفحص.' };
  }

  let url;
  let indicators = [];
  let riskLevel = 'low'; // low, warning, high

  try {
    let formatted = rawUrl.trim();
    if (!formatted.startsWith('http://') && !formatted.startsWith('https://')) {
      formatted = 'https://' + formatted;
    }
    url = new URL(formatted);
  } catch {
    return {
      status: 'high',
      riskScore: 100,
      indicators: ['صيغة الرابط غير سليمة أو تحتوي على محارف غير قياسية.'],
      disclaimer: 'هذا التحليل أولي وتوعوي، ولا يضمن أن الرابط آمن. عدم ظهور مؤشرات خطورة لا يعني أن الموقع موثوق.'
    };
  }

  // 1. فحص البروتوكول
  if (url.protocol === 'http:') {
    indicators.push({
      type: 'warning',
      text: 'الرابط لا يستخدم تشفير HTTPS الآمن؛ البيانات المرسلة عبره غير مشفرة.'
    });
  }

  // 2. فحص استخدام عنوان IP مباشرة بدلاً من اسم نطاق
  const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipPattern.test(url.hostname)) {
    indicators.push({
      type: 'danger',
      text: 'الرابط يستخدم عنوان IP رقمي مباشر بدلاً من اسم نطاق رسمي، وهذا أسلوب شائع في الهجمات.'
    });
    riskLevel = 'high';
  }

  // 3. فحص طول النطاق الفرعي وعدد النقاط
  const subdomains = url.hostname.split('.');
  if (subdomains.length > 4) {
    indicators.push({
      type: 'warning',
      text: 'يحتوي الرابط على نطاقات فرعية متعددة وغير مألوفة، ما قد يشير لمحاولة انتحال.'
    });
  }

  // 4. كلمات التصيد الشائعة في المسار أو النطاق
  const suspiciousKeywords = ['verify', 'banking', 'secure-update', 'login-confirm', 'gift', 'free-voucher', 'prize'];
  const matchedKeywords = suspiciousKeywords.filter(kw => url.href.toLowerCase().includes(kw));
  if (matchedKeywords.length > 0) {
    indicators.push({
      type: 'warning',
      text: `تم العثور على كلمات تستخدم بكثرة في صفحات التصيد: (${matchedKeywords.join(', ')})`
    });
  }

  // 5. استخدام نطاقات مشبوهة رخيصة شائعة الاستخدام في البريد العشوائي
  const suspiciousTLDs = ['.top', '.xyz', '.work', '.click', '.tk', '.ga'];
  if (suspiciousTLDs.some(tld => url.hostname.endsWith(tld))) {
    indicators.push({
      type: 'warning',
      text: 'ينتهي الرابط بنطاق عالي المستوى (TLD) يكثر تسجيله في حملات الاحتيال المؤقتة.'
    });
  }

  // تقييم النتيجة الإجمالية
  const hasDanger = indicators.some(i => i.type === 'danger');
  if (hasDanger || indicators.length >= 3) {
    riskLevel = 'high';
  } else if (indicators.length > 0) {
    riskLevel = 'warning';
  }

  return {
    hostname: url.hostname,
    protocol: url.protocol,
    riskLevel,
    indicators,
    disclaimer: 'هذا التحليل أولي وتوعوي، ولا يضمن أن الرابط آمن. عدم ظهور مؤشرات خطورة لا يعني أن الموقع موثوق.'
  };
};
