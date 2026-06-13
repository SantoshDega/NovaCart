import { BsCartPlusFill, BsStarFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
export default function ProductCard({ product }) {
    const dispatch = useDispatch();
    return (
        <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card h-100 border-0 shadow-sm">
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        className="card-img-top p-3"
                        style={{
                            height: "220px",
                            objectFit: "contain",
                            padding: "20px"
                        }}
                        alt={product.title}
                    />
                </Link>


                <div className="card-body d-flex flex-column">

                    <div className="d-flex justify-content-between">

                        <span className="badge bg-info text-dark">
                            {product.category}
                        </span>
                        <small className="text-warning fw-bold">
                            <BsStarFill /> {product.rating?.rate ?? 4.5}
                        </small>

                    </div>

                    <Link
                        to={`/product/${product.id}`}
                        className="text-decoration-none text-dark"
                    >
                        <h5 className="fw-bold mt-3">
                            {product.title}
                        </h5>
                    </Link>

                    <p
                        className="text-muted"
                        style={{
                            fontSize: "14px",
                            minHeight: "50px",
                        }}
                    >
                        {product.description}
                    </p>

                    <div className="mt-auto d-flex justify-content-between align-items-center">

                        <h4 className="fw-bold">
                            ${product.price}
                        </h4>

                        <button className="btn btn-dark btn-sm" onClick={() => dispatch(addToCart(product))}>
                            <BsCartPlusFill /> Add
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
}