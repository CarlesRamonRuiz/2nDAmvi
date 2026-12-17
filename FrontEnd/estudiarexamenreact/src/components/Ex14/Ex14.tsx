import { useState} from "react";
import {ThemeContext} from "./ex14.ts";
import "./ex14.css";
function Ex14(){
    const [theme, setTheme] = useState("light");

    function canviarTema() {
        if (theme === "light"){
            setTheme("dark");
        }else {
            setTheme("light");
        }
    }

    return(
        <>
            <ThemeContext.Provider value={theme}>
        <p className={theme}>Tema : {theme}</p>
        <button onClick={canviarTema}>Canvia a {theme==="light" ? "dark":"light"}</button>
    </ThemeContext.Provider>
</>
    );
}
export default Ex14;