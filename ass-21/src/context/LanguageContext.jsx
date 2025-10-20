import { createContext, useMemo, useState } from "react"

const LanguageContext = createContext({
    language: 'en',
    toggleLanguage: () => {},
    dictionary: { title: '', welcome: '' }
});

const DICTIONARY = {
    en: {
        title: "Multi-Context App",
        welcome: "Welcome to My App",
        themeButton: "Toggle Theme",
        langButton: "Change Language (ID)",
        footerTheme: "Current Theme:",
        footerLang: "Current Language:",
        description: "The content text and overall styles change based on the active contexts."
    },
    id: {
        title: "Aplikasi Multi-Konteks",
        welcome: "Selamat Datang di Aplikasi Saya",
        themeButton: "Ubah Tema",
        langButton: "Ganti Bahasa (EN)",
        footerTheme: "Tema Saat Ini:",
        footerLang: "Bahasa Saat Ini:",
        description: "Konten teks dan keseluruhan desain akan berubah sesuai konteks yang sedang aktif."
    },
};

const LanguageProvider = ({ children }) => {
  const [ language, setLanguage ] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prevLang => (prevLang === 'en' ? 'id' : 'en'));
  };

  const dictionary = DICTIONARY[language];

  const langValue = useMemo(() => ({
        language,
        toggleLanguage,
        dictionary,
  }), [language, dictionary]);

  return (
    <LanguageContext.Provider value={langValue}>
        {children}
    </LanguageContext.Provider>
  );
};

export { LanguageContext, LanguageProvider, DICTIONARY }