import { useEffect } from "react";
import ThemeStores from "../stores/ThemeStores";

export default function ThemeProvider({ children }) {
  const theme = ThemeStores((state) => state.theme);

  useEffect(() => {
    const actif = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", actif);
    document.documentElement.classList.toggle("dark", actif === "dark");
  }, [theme]);

  return children;
}