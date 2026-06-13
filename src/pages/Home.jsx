import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  return (
    <>
      <Hero />

      <div className="container my-5">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>
            <h2 className="fw-bold">Products</h2>
            <p className="text-muted">
              Showing {products.length} products
            </p>
          </div>

          <select className="form-select" style={{ width: "180px" }}>
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>

        </div>

        {/* Products */}
        <div className="row">

          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
            </div>
          )}

        </div>

      </div>
    </>
  );
}