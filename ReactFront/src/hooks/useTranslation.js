import { useState } from "react";
import { translations } from "../data/datas";


export const useTranslate = () => {
    const [lan, setLang]= useState(
        localStorage.getItem("lan") || "en"
    )
    const t = (key)=> translations[lan][key] || key

    const changeLanguage =(newLang)=>{
        localStorage.setItem("lan", newLang)
        setLang(newLang)
    }
    console.log("Current language:", lan);
console.log("t('welcome'):", t("welcome"));


  return {t, changeLanguage};
};