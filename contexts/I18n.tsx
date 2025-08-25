import React, { createContext, useContext, useMemo } from 'react';
import { useLanguage, LanguageCode } from '@/contexts/LanguageContext';

type Dictionary = Record<string, string>;

const messages: Record<LanguageCode, Dictionary> = {
  en: {
    home: 'Home',
    voice: 'Voice',
    chat: 'Chat',
    analyze: 'Analyze',
    profile: 'Profile',
    welcomeBack: 'Welcome back',
    language: 'Language',
    settings: 'Settings',
    preferences: 'PREFERENCES',
    selectLanguage: 'Select Language',
    chooseLanguageForApp: 'Choose your preferred language for the app',
  },
  fr: {
    home: 'Accueil',
    voice: 'Voix',
    chat: 'Discussion',
    analyze: 'Analyser',
    profile: 'Profil',
    welcomeBack: 'Bon retour',
    language: 'Langue',
    settings: 'Paramètres',
    preferences: 'PRÉFÉRENCES',
    selectLanguage: 'Sélectionner la langue',
    chooseLanguageForApp: "Choisissez votre langue préférée pour l'application",
  },
  rw: {
    home: 'Ahabanza',
    voice: 'Ijwi',
    chat: 'Ikiganiro',
    analyze: 'Isesengura',
    profile: 'Umwirondoro',
    welcomeBack: 'Urakaza neza',
    language: 'Ururimi',
    settings: 'Igenamiterere',
    preferences: 'IBIKUNZE',
    selectLanguage: 'Hitamo Ururimi',
    chooseLanguageForApp: 'Hitamo ururimi ukunda gukoresha muri porogaramu',
  },
  sw: {
    home: 'Nyumbani',
    voice: 'Sauti',
    chat: 'Majadiliano',
    analyze: 'Changanua',
    profile: 'Wasifu',
    welcomeBack: 'Karibu tena',
    language: 'Lugha',
    settings: 'Mipangilio',
    preferences: 'MAPENDEKEZO',
    selectLanguage: 'Chagua Lugha',
    chooseLanguageForApp: 'Chagua lugha unayopendelea kwa programu',
  },
};

const I18nContext = createContext<(key: string) => string>(() => '');

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  const t = useMemo(() => {
    const dict = messages[language] || messages.en;
    return (key: string) => dict[key] ?? key;
  }, [language]);
  return <I18nContext.Provider value={t}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}



