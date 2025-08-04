import React from "react";
import MinimalLayout from "../components/Layouts/MinimalLayout";
import SidebarLayout from "../components/Layouts/SidebarLayout";
import GridLayout from "../components/Layouts/GridLayout";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";
const Contact: React.FC = () => {
 const { current } = useTheme();
 const Layout =
 current.layout === "sidebar"
 ? SidebarLayout
 : current.layout === "grid"
 ? GridLayout
 : MinimalLayout;
 return (
 <Layout>
 <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} 
transition={{ duration: 0.3 }}>
 <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
 <p className="mb-1">Abc company</p>
 <p>567,melium nagar oppo</p>
 <p>Singapore 139953</p>
 <p>Contact: +7856341205</p>
 <p>Email: abc@company.com</p>
 </motion.div>
 </Layout>
 );
};
export default Contact;