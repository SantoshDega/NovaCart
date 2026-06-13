import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="row justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-lg-5 col-md-7">

          <div className="card shadow-lg border-0 p-4 rounded-4">

            <h2 className="text-center fw-bold mb-2">
              Create Account
            </h2>

            <p className="text-center text-muted mb-4">
              Join NovaCart today
            </p>

            <form>

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Create password"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm password"
                />
              </div>

              <button className="btn btn-dark w-100">
                Register
              </button>

            </form>

            <p className="text-center mt-4 mb-0">
              Already have an account?{" "}
              <Link
                to="/login"
                className="fw-bold text-decoration-none"
              >
                Login
              </Link>
            </p>

          </div>

        </div>
      </div>
    </div>
  );
}