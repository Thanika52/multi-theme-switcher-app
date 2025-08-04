export type ThemeKey = "theme1" | "theme2" | "theme3";
export interface ThemeDefinition {
name: string;
background: string; // tailwind classes or raw
text: string;
accent: string;
font: string; // tailwind font family key
layout: "minimal" | "sidebar" | "grid";
}
export const themes: Record<ThemeKey, ThemeDefinition> = {
theme1: {
name: "Light Minimal",
background: "bg-white",
text: "text-gray-900",
accent: "bg-blue-500 hover:bg-blue-600",
font: "sans",
layout: "minimal",
},
theme2: {
name: "Dark Sidebar",
background: "bg-gray-900",
text: "text-white",
accent: "bg-purple-600 hover:bg-purple-700",
font: "serif",
layout: "sidebar",
},
theme3: {
name: "Colorful Grid",
background: "bg-gradient-to-br from-pink-50 via-yellow-50 to-sky-50",
text: "text-gray-800",
accent: "bg-gradient-to-r from-fuchsia-500 to-indigo-500",
font: "playful",
layout: "grid",
},
};