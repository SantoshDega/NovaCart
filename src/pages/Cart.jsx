import {
  useSelector,
  useDispatch,
} from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/cartSlice";

export default function Cart() {

  const dispatch = useDispatch();

  const cart = useSelector(
    (state) => state.cart.items
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (

        <div className="alert alert-info">
          Your cart is empty.
        </div>

      ) : (

        <>

          <table className="table table-bordered align-middle">

            <thead className="table-dark">

              <tr>

                <th>Product</th>

                <th>Price</th>

                <th>Quantity</th>

                <th>Total</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {cart.map((item) => (

                <tr key={item.id}>

                  <td>

                    <div className="d-flex align-items-center gap-3">

                      <img
                        src={item.image}
                        alt={item.title}
                        width="70"
                        height="70"
                        style={{ objectFit: "contain" }}
                      />

                      <div>

                        <h6 className="mb-0">
                          {item.title}
                        </h6>

                        <small className="text-muted">
                          {item.category}
                        </small>

                      </div>

                    </div>

                  </td>

                  <td>

                    ${item.price}

                  </td>

                  <td>

                    <div className="btn-group">

                      <button
                        className="btn btn-outline-dark"
                        onClick={() =>
                          dispatch(
                            decreaseQuantity(item.id)
                          )
                        }
                      >
                        -
                      </button>

                      <button
                        className="btn btn-light"
                      >
                        {item.quantity}
                      </button>

                      <button
                        className="btn btn-outline-dark"
                        onClick={() =>
                          dispatch(
                            increaseQuantity(item.id)
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                  </td>

                  <td>

                    $
                    {(item.price * item.quantity).toFixed(2)}

                  </td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        dispatch(
                          removeFromCart(item.id)
                        )
                      }
                    >
                      Remove
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <div className="text-end">

            <h3>

              Grand Total : $

              {total.toFixed(2)}

            </h3>

            <button
              className="btn btn-success btn-lg mt-3"
            >
              Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}