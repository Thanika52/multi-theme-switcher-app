import React from "react";
import { Product } from "../types/products";
import { useTheme } from "../context/ThemeContext";
import clsx from "clsx";
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { current } = useTheme();
  return (
    <div
      className={clsx(
        "rounded-lg shadow-md overflow-hidden flex flex-col p-4 transition-all duration-300",
        current.background === "bg-white" ? "border border-gray-200" : ""
      )}
    >
      <div className="h-40 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full 
object-contain"
          loading="lazy"
        />
      </div>
      <h3 className="font-semibold text-lg line-clamp-2">{product.title}</h3>
      <p className="text-sm">{product.description.slice(0, 80)}...</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="font-bold">${product.price.toFixed(2)}</div>
        <button
          className={clsx(
            "px-4 py-2 rounded-md text-white text-sm font-medium transition",
            current.accent
          )}
        >
          Buy
        </button>
      </div>
    </div>
  );
};
export default ProductCard;
