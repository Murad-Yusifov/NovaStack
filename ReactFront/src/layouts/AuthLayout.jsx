import { Outlet } from "react-router-dom";
import "./styles/Authstyle.scss";
import { languages } from "../data/datas";
import { useEffect, useRef, useState } from "react";
import { IoLanguageOutline } from "react-icons/io5";
import { useTranslate } from "../hooks/useTranslation";

const AuthLayout = () => {
  // I need a localStorage for storring the language
  // Then I am going to change the language for all the pages from the one place.

//   const [lan, setLan] = useState(localStorage.getItem("lan") || "en");
const {t, changeLanguage}= useTranslate()
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  function handleSelect(lan) {
    changeLanguage(lan)
    setOpen(false);
  }


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
          setOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  

//   console.log(t("welcome"))

  return (
    <>
      <div className="languuage" ref={menuRef}>
        <button onClick={() => setOpen((prev) => !prev)}>
          <IoLanguageOutline />
        </button>
        {open && (
          <div className="menu">
            {languages.map((el) => {
              const lang = el.toLowerCase();
              return (
                <button
                  className={`${lang} btn`}
                  onClick={() => handleSelect(lang)}
                  key={el}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div>
        <Outlet />
      </div>
      <p>{t("welcome")}</p>
    </>
  );
};

export default AuthLayout;

// Here I am going to add llanguage at the right top side with an icon (from the react router).
// Then the language rules for changing from the vaanilla javascript that I previousely wrote.

// Junk Codes:
// function changeLannguage (lan){
//     // const local = localStorage.getItem("lan") || "en"
//     let setLan =

// }
