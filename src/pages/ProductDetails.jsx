import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../services/api";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductDetails() {

  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    loadProduct();
  }, []);

  async function loadProduct() {

    const products = await getProducts();

    const item = products.find(
      (p) => p.id === Number(id)
    );

    setProduct(item);
  }

  if (!product)
    return (
      <div className="text-center py-5">
        Loading...
      </div>
    );

  return (
    <div className="container py-5">

      <div className="row">

        <div className="col-md-5">

          <img
            src={product.image}
            className="img-fluid"
            alt={product.title}
          />

        </div>

        <div className="col-md-7">

          <span className="badge bg-info text-dark mb-3">
            {product.category}
          </span>

          <h2>{product.title}</h2>

          <h3 className="text-success my-3">
            ${product.price}
          </h3>

          <p>{product.description}</p>

          <button
  className="btn btn-dark btn-lg"
  onClick={() => dispatch(addToCart(product))}
>
  Add To Cart
</button>

        </div>

      </div>

    </div>
  );
}