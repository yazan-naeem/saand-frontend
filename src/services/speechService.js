/**
 * محرك النطق الصوتي العربي لمنصة سند
 * يعتمد على تقنية Web Speech API المدعومة في جميع المتصفحات والهواتف
 */

class SpeechService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.utterance = null;
    this.rate = 1.0;
  }

  // تنظيف النص من الرموز البرمجية وقراءته بنقاء
  cleanText(text) {
    if (!text) return '';
    return text
      .replace(/https?:\/\/\S+/g, 'رابط إلكتروني')
      .replace(/[#*_`~>]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // البحث عن أفضل صوت عربي متاح بالجهاز
  getArabicVoice() {
    if (!this.synth) return null;
    const voices = this.synth.getVoices();
    return (
      voices.find(v => v.lang.startsWith('ar') || v.lang.includes('Arabic')) ||
      voices.find(v => v.lang.includes('ar-SA') || v.lang.includes('ar-XA')) ||
      null
    );
  }

  speak(text, onEndCallback = null) {
    if (!this.synth) {
      alert('متصفحك لا يدعم خاصية القراءة الصوتية.');
      return;
    }

    this.stop();

    const cleaned = this.cleanText(text);
    if (!cleaned) return;

    this.utterance = new SpeechSynthesisUtterance(cleaned);
    this.utterance.lang = 'ar-SA';
    this.utterance.rate = this.rate;

    const voice = this.getArabicVoice();
    if (voice) {
      this.utterance.voice = voice;
    }

    if (onEndCallback) {
      this.utterance.onend = onEndCallback;
      this.utterance.onerror = onEndCallback;
    }

    this.synth.speak(this.utterance);
  }

  pause() {
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
    }
  }

  resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  setRate(rate) {
    this.rate = rate;
  }
}

export const speechService = new SpeechService();
