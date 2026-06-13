export default function Hero() {
  return (
    <section
      className="text-white d-flex align-items-center"
      style={{
        height: "430px",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)), url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1800&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-7">

            <p
              className="fw-bold text-uppercase"
              style={{
                letterSpacing: "2px",
                color: "#8EF5E2",
              }}
            >
              NEW COLLECTION
            </p>

            <h1
              className="fw-bold"
              style={{
                fontSize: "62px",
                lineHeight: "70px",
              }}
            >
              Shop reliable products for
              <br />
              everyday work and life.
            </h1>

            <p
              className="mt-4"
              style={{
                fontSize: "28px",
                maxWidth: "700px",
              }}
            >
              Curated electronics, fashion,
              home goods and accessories
              with a fast local cart
              experience.
            </p>

          </div>

          <div className="col-lg-5">

            <div
              className="row text-white"
              style={{
                backdropFilter: "blur(12px)",
                background: "rgba(255,255,255,.12)",
                borderRadius: "15px",
                overflow: "hidden",
              }}
            >
              <div className="col-4 border-end p-4">
                <h1 className="fw-bold">50</h1>
                <small>Products</small>
              </div>

              <div className="col-4 border-end p-4">
                <h1 className="fw-bold">5</h1>
                <small>Pages</small>
              </div>

              <div className="col-4 p-4">
                <h1 className="fw-bold">24h</h1>
                <small>Dispatch</small>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}