import { useState } from "react";

export default function useLanguage() {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  const changeLanguage = (newLang) => {
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  return { lang, changeLanguage };
}
