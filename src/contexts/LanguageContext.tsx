import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type LangKey = "en" | "hi" | "pa";

// Fix require() for bundlers
function loadJSON(path: any) {
  return path.default ? path.default : path;
}

export const translations = {
  en: loadJSON(require("../assets/lang/en.json")),
  hi: loadJSON(require("../assets/lang/hi.json")),
  pa: loadJSON(require("../assets/lang/pa.json")),
};

type LangContextType = {
  lang: LangKey;
  t: (key: string) => string;
  setLang: (l: LangKey) => void;
};

const LanguageContext = createContext<LangContextType>({
  lang: "en",
  t: (k) => k,
  setLang: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }: any) => {
  const [lang, setLangState] = useState<LangKey>("en");

  // Load saved language
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("APP_LANG");
      if (saved) setLangState(saved as LangKey);
    })();
  }, []);

  const setLang = async (l: LangKey) => {
    setLangState(l);
    await AsyncStorage.setItem("APP_LANG", l);
  };

  const t = (key: string) => {
    const dict = translations[lang];
    return dict[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, t, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};
