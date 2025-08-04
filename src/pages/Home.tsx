import React, { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import { Product } from "../types/products";
import ProductCard from "../components/ProductCard";
import { useTheme } from "../context/ThemeContext";
import MinimalLayout from "../components/Layouts/MinimalLayout";
import SidebarLayout from "../components/Layouts/SidebarLayout";
import GridLayout from "../components/Layouts/GridLayout";
import { motion } from "framer-motion";
const Home: React.FC = () => {
const [products, setProducts] = useState<Product[]>([]);
const [error, setError] = useState<string | null>(null);
const [loading, setLoading] = useState(true);
const { current } = useTheme();
useEffect(() => {
setLoading(true);
fetchProducts()
.then((data) => setProducts(data))
.catch((e) => setError((e as Error).message))
.finally(() => setLoading(false));
}, []);
const Layout =
current.layout === "sidebar"
? SidebarLayout
: current.layout === "grid"
? GridLayout
: MinimalLayout;
return (
<Layout>
 <motion.div
initial={{ opacity: 0, y: 10 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4 }}
>
<h1 className="text-3xl font-bold mb-4">Welcome to Multi-Theme Shop</h1>
<p className="mb-6 max-w-prose">
This is sample content demonstrating theme switching, layout changes,
and product
loading from an API. Resize the window to see responsiveness.
</p>
{error && <div className="text-red-500 mb-4">Error: {error}</div>}
{loading ? (
<div className="py-10 text-center">Loading products...</div>
) : (
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{products.map((p) => (
<ProductCard key={p.id} product={p} />
))}
</div>
)}
</motion.div>
</Layout>
);
};
export default Home;   