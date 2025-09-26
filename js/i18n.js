// 多语言支持功能
class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('language') || 'zh';
    this.translations = {};
    this.init();
  }

  async init() {
    // 加载语言文件
    await this.loadTranslations('zh');
    await this.loadTranslations('en');
    
    // 设置初始语言
    this.setLanguage(this.currentLang);
    
    // 绑定语言切换按钮事件
    this.bindLanguageSwitcher();
  }

  async loadTranslations(lang) {
    try {
      const response = await fetch(`lang/${lang}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load ${lang} translations`);
      }
      this.translations[lang] = await response.json();
    } catch (error) {
      console.error(`Error loading ${lang} translations:`, error);
    }
  }

  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.error(`Translations for ${lang} not available`);
      return;
    }
    
    this.currentLang = lang;
    localStorage.setItem('language', lang);
    
    // 更新HTML语言属性
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en-US';
    
    // 更新页面文本
    this.updatePageText();
    
    // 更新语言切换按钮状态
    this.updateLanguageSwitcher();
  }

  updatePageText() {
    // 获取所有带有data-i18n属性的元素
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = this.getTranslation(key);
      
      if (translation) {
        element.textContent = translation;
      }
    });
  }

  getTranslation(key) {
    // 支持嵌套键，如 "nav.title"
    const keys = key.split('.');
    let translation = this.translations[this.currentLang];
    
    for (const k of keys) {
      if (translation && typeof translation === 'object' && k in translation) {
        translation = translation[k];
      } else {
        return null;
      }
    }
    
    return translation;
  }

  bindLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
      button.addEventListener('click', () => {
        const lang = button.getAttribute('data-lang');
        this.setLanguage(lang);
      });
    });
  }

  updateLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
      const lang = button.getAttribute('data-lang');
      if (lang === this.currentLang) {
        button.classList.add('active');
      } else {
        button.classList.remove('active');
      }
    });
  }
}

// 当DOM加载完成后初始化多语言功能
document.addEventListener('DOMContentLoaded', () => {
  window.i18n = new I18n();
});