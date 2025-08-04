import React, { createContext, useContext, useEffect, useState } from "react";
import { themes, ThemeKey, ThemeDefinition } from "../styles/themes";
interface ThemeContextValue {
current: ThemeDefinition;
key: ThemeKey;
setThemeKey: (k: ThemeKey) => void;
}
const defaultKey: ThemeKey = "theme1";
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
export const ThemeProvider: React.FC<React.PropsWithChildren<{}>> = ({
children }) => {
const [key, setKeyInternal] = useState<ThemeKey>(defaultKey);
useEffect(() => {
const stored = localStorage.getItem("theme") as ThemeKey | null;
if (stored && themes[stored]) {
setKeyInternal(stored);
}
}, []);
const setThemeKey = (k: ThemeKey) => {
setKeyInternal(k);
localStorage.setItem("theme", k);
};
const value: ThemeContextValue = { current: themes[key], key, setThemeKey };
return <ThemeContext.Provider value={value}>{children}</
ThemeContext.Provider>;
};
export const useTheme = () => {
const ctx = useContext(ThemeContext);
if (!ctx) throw new Error("useTheme must be inside ThemeProvider");
return ctx;
};