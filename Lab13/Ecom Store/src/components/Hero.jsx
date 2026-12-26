export default function Hero() {
  return (
    <section className="hero-section-full d-flex align-items-center">
      <div className="container py-4">
        <div className="row align-items-center">
          <div className="col-lg-8 col-xl-7">
            <span className="badge hero-badge px-3 py-2 rounded-pill fw-medium mb-3">
              Premium Pakistani Men's Fashion
            </span>
            <h1 className="display-3 fw-bold lh-sm mb-3">
              Style That Defines You
            </h1>
            <p className="lead mb-4 fs-4">
              Discover premium chains, rings, bracelets and grooming essentials
              made for the modern Pakistani man.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a href="#catalog"
                className="btn btn-hero-light btn-lg px-4 py-3 fw-bold fs-6 rounded-pill text-decoration-none">
                Explore Collection
              </a>
              <button
                className="btn btn-hero-outline btn-lg px-4 py-3 fw-bold fs-6 rounded-pill"
                data-bs-toggle="modal"
                data-bs-target="#addProductModal">
                + Add Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
