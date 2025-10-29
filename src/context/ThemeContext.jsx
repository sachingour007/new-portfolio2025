import { useContext, createContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const toggleTheme = () => {
    setIsDark((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove(isDark === "light" ? "dark" : "light");
    html.classList.add(isDark);
    localStorage.setItem("theme", isDark);
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
