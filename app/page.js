'use client';
import { use, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Works from "./components/Works.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useState } from "react";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  // useEffect(() => {
  //   const savedTheme = localStorage.getItem("theme");
  //   if (savedTheme) {
  //     setIsDarkMode(savedTheme === "dark");
  //   } else {
  //     // Default to dark mode if no preference is saved
  //     setIsDarkMode(true);
  //   }
  // }, []);
  useEffect(() => {
    if(localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
  }
},[]);
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    }else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
    

  },[isDarkMode]);

  return (
    <>
    {/* NavBar Component */}
    <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
    {/* Header Component */}
    <Header isDarkMode={isDarkMode} />
    {/* About Section */}
    <About isDarkMode={isDarkMode}/>
    <Services isDarkMode={isDarkMode}/>
    <Works isDarkMode={isDarkMode} />
    <Contact isDarkMode={isDarkMode}/>
    {/* Footer Component */}
    <Footer isDarkMode={isDarkMode} />
    </>
  );
}
