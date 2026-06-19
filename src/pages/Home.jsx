import { useEffect, useMemo, useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort]);

  const categories = useMemo(() => {
    return [
      "all",
      ...new Set(products.map((item) => item.category)),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (search.trim()) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      data = data.filter(
        (item) => item.category === category
      );
    }

    switch (sort) {
      case "low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "az":
        data.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "za":
        data.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
        break;

      default:
        break;
    }

    return data;
  }, [products, search, category, sort]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <>
      <Hero />

      <div className="container my-5">

        <div className="row g-3 mb-4">

          <div className="col-lg-4">

            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <div className="col-lg-4">

            <select
              className="form-select"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >

              {categories.map((cat) => (
                <option
                  key={cat}
                  value={cat}
                >
                  {cat === "all"
                    ? "All Categories"
                    : cat}
                </option>
              ))}

            </select>

          </div>

          <div className="col-lg-4">

            <select
              className="form-select"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
            >
              <option value="">
                Featured
              </option>

              <option value="low">
                Price Low → High
              </option>

              <option value="high">
                Price High → Low
              </option>

              <option value="az">
                Name A → Z
              </option>

              <option value="za">
                Name Z → A
              </option>

            </select>

          </div>

        </div>

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            Products
          </h2>

          <span className="text-muted">
            Showing {currentProducts.length} of{" "}
            {filteredProducts.length} products
          </span>

        </div>

        <div className="row">{products.length === 0 ? (

  <div className="col-12 text-center py-5">
    <div
      className="spinner-border text-primary"
      role="status"
    >
      <span className="visually-hidden">
        Loading...
      </span>
    </div>

    <p className="mt-3">
      Loading Products...
    </p>

  </div>

) : currentProducts.length > 0 ? (

  currentProducts.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
    />
  ))

) : (

  <div className="col-12 text-center py-5">

    <h3 className="text-danger">
      No Products Found
    </h3>

    <p className="text-muted">
      Try searching with another keyword.
    </p>

  </div>

)}

</div>

{/* Pagination Starts Here */}
{totalPages > 1 && (
  <div className="d-flex justify-content-center mt-5">
    <nav>
      <ul className="pagination">

        <li
          className={`page-item ${
            currentPage === 1 ? "disabled" : ""
          }`}
        >
          <button
            className="page-link"
            onClick={() => {
              if (currentPage > 1) {
                setCurrentPage(currentPage - 1);
              }
            }}
          >
            Previous
          </button>
        </li>

        {Array.from(
          { length: totalPages },
          (_, index) => (
            <li
              key={index}
              className={`page-item ${
                currentPage === index + 1
                  ? "active"
                  : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>
            </li>
          )
        )}

        <li
          className={`page-item ${
            currentPage === totalPages
              ? "disabled"
              : ""
          }`}
        >
          <button
            className="page-link"
            onClick={() => {
              if (currentPage < totalPages) {
                setCurrentPage(currentPage + 1);
              }
            }}
          >
            Next
          </button>
        </li>

      </ul>
    </nav>
  </div>
)}

      </div>
    </>
  );
} 