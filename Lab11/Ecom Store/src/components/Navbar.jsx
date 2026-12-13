export default function Navbar({ count }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light navbar-custom sticky-top py-3">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2" href="#">
          <span className="brand-icon d-flex align-items-center justify-content-center">
            <i aria-hidden="true" className="bi bi-gem"></i>
          </span>
          <span>Bait-ul-Nafees</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navContent" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navContent">
          <ul className="navbar-nav me-auto ms-lg-4 fw-semibold">
            <li className="nav-item">
              <a className="nav-link active px-3" href="#catalog">Shop</a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="#reviews">Reviews</a>
            </li>
            <li className="nav-item">
              <button className="nav-link px-3 fw-semibold btn btn-link text-decoration-none"
                data-bs-toggle="modal" data-bs-target="#addProductModal">
                <i aria-hidden="true" className="bi bi-plus-circle me-1"></i>
                Add Product
              </button>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            <button className="btn btn-nav-action px-3 py-2 rounded-pill fw-semibold small d-flex align-items-center gap-2 position-relative"
              data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
              <i aria-hidden="true" className="bi bi-bag fs-6"></i>
              <span>Cart</span>
              <span className="badge rounded-pill cart-count-badge" aria-live="polite">{count}</span>
            </button>
            <a href="login.html"
              className="btn btn-brand-dark px-3 py-2 rounded-pill fw-semibold small d-flex align-items-center gap-2 text-decoration-none">
              <i aria-hidden="true" className="bi bi-person-circle fs-6"></i>
              <span>Account</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
