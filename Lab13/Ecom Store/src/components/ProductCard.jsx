import Stars from './Stars'

export default function ProductCard({ product, onAdd, isNew, disabled }) {
  return (
    <article className="product-card-item" id={isNew ? "newProduct" : undefined}>
      <div className="product-card">
        <div className="product-img-wrapper">
          <img src={product.image || undefined} alt={product.name} />
          <span className="badge product-badge">{product.category}</span>
        </div>
        <div className="p-4 d-flex flex-column flex-grow-1">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
            <h3 className="fw-bold mb-0 fs-3 text-break">{product.name}</h3>
            <span className="fw-bold fs-4">Rs. {product.price.toLocaleString('en-PK')}</span>
          </div>
          <div className="mb-2">
            {product.reviews > 0 && <Stars rating={product.rating} />}
            <span className="text-muted ms-2">({product.reviews} reviews)</span>
          </div>
          <p className="text-muted flex-grow-1 lh-base mb-4 text-break">{product.description}</p>
          <div className="pt-3 border-top">
            <button className="btn btn-brand-dark w-100 py-3 fw-bold rounded-3"
              disabled={disabled} data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas"
              onClick={() => onAdd(product)}>
              <i aria-hidden="true" className="bi bi-bag-plus me-2" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
