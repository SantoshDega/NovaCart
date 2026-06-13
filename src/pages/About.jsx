export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">About NovaCart</h1>
          <p className="lead mt-3">
            A modern React e-commerce project built for learning and shopping.
          </p>
        </div>
      </section>

      {/* About Content */}
      <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80"
              alt="About"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold mb-4">
              Who We Are
            </h2>

            <p className="text-muted">
              NovaCart is a simple React-based shopping platform that allows
              users to browse products, search by category, view product
              details, and manage a shopping cart.
            </p>

            <p className="text-muted">
              This project demonstrates React components, routing, Context API,
              API integration, Local Storage, and responsive Bootstrap design.
            </p>

            <div className="row mt-4">

              <div className="col-4 text-center">
                <h2 className="fw-bold text-primary">50+</h2>
                <p>Products</p>
              </div>

              <div className="col-4 text-center">
                <h2 className="fw-bold text-success">100+</h2>
                <p>Customers</p>
              </div>

              <div className="col-4 text-center">
                <h2 className="fw-bold text-danger">24/7</h2>
                <p>Support</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Features */}
      <div className="container pb-5">

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>🚚 Fast Delivery</h4>
                <p className="text-muted">
                  Quick and secure delivery for every order.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>🛒 Easy Shopping</h4>
                <p className="text-muted">
                  Browse, search and buy products with ease.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>🔒 Secure Platform</h4>
                <p className="text-muted">
                  Built with modern React practices and clean UI.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}