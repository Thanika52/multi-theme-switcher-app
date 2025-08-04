import React from "react";
import MinimalLayout from "../components/Layouts/MinimalLayout";
import SidebarLayout from "../components/Layouts/SidebarLayout";
import GridLayout from "../components/Layouts/GridLayout";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";
const About: React.FC = () => {
 const { current } = useTheme();
 const Layout =
 current.layout === "sidebar"
 ? SidebarLayout
 : current.layout === "grid"
 ? GridLayout : MinimalLayout;
 return (
 <Layout>
 <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, 
scale: 1 }} transition={{ duration: 0.4 }}>
 <h1 className="text-3xl font-bold mb-4">About Us</h1>
 <p className="mb-2">This app demonstrates a multi-theme switcher with 
three distinct themes.</p>
 <p>
 Theme 1: Light minimal. <br/>Theme 2: Dark with sidebar. <br/>Theme 3: Colorful 
grid with playful font.
 </p>
 </motion.div>
 </Layout>
 );
};
export default About;