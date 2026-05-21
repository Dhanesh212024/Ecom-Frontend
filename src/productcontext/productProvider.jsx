import { useState, useEffect } from "react";
import { ProductContext } from "./productContext";
import { getProducts } from "../api/products";


export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const normalizeProducts = (data) => {
    const productList = Array.isArray(data) ? data : data?.products || [];

    return productList.map((product, index) => ({
      ...product,
      id: product.id ?? product._id ?? index + 1,
      name: product.name ?? product.title ?? "",
      desc: product.desc ?? product.description ?? "",
      discount: product.discount ?? 0,
    }));
  };

  const fetchProducts = async () => {
    try {
      const response = await getProducts();

      if (response.success) {
        setProducts(normalizeProducts(response.data));
      } else {
        console.error(response.message);
      }
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading, fetchProducts }}>
      {children}
    </ProductContext.Provider>
  );
};
