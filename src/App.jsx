 
import './App.css'
import { React, useState, createContext } from "react";
import ThemeSwitcher from './Components/ThemeSwitcher.jsx';
import Home from './Components/Home.jsx';
 
export const ThemeContext = createContext();


export default function App() {
  const [theme, setTheme] = useState("barbie");
 
  function toggleTheme() {
    setTheme(function (prevTheme) {
      return prevTheme === "barbie" ? "oppenheimer" : "barbie";
    });
  }

  return (
    <>
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeSwitcher />
      <Home /> 
    </ThemeContext.Provider>
  
  </>
  )
}



