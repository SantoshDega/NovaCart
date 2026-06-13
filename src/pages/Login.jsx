export default function Login() {
  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="row justify-content-center align-items-center" style={{ minHeight: "100vh" }}>

        <div className="col-md-5">

          <div className="card shadow-lg border-0 p-4">

            <h2 className="fw-bold text-center mb-4">
              Welcome Back
            </h2>

            <p className="text-center text-muted mb-4">
              Login to your NovaCart account
            </p>

            <form>

              <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                />
              </div>

              <div className="d-flex justify-content-between mb-3">

                <div className="form-check">

                  <input
                    className="form-check-input"
                    type="checkbox"
                  />

                  <label className="form-check-label">
                    Remember me
                  </label>

                </div>

                <a href="#" className="text-decoration-none">
                  Forgot Password?
                </a>

              </div>

              <button className="btn btn-dark w-100">
                Login
              </button>

            </form>

            <p className="text-center mt-4">
              Don't have an account?
              <span className="fw-bold"> Register</span>
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}