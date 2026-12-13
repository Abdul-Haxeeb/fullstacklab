import ProductCard from './ProductCard'

const groups = [
  { title: 'Chains & Hand Chains', categories: ['Chains', 'Hand Chains'], label: 'Premium accessories' },
  { title: 'Rings & Bracelets', categories: ['Rings', 'Bracelets'], label: 'Everyday style' },
  { title: "Men's Grooming", categories: ['Grooming'], label: 'Grooming essentials' }
]

export default function Catalog({ products, onAdd, savingCart }) {
  return (
    <section id="catalog" className="py-5 bg-white">
      <div className="container py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
          <div>
            <span className="text-uppercase fw-bold small section-label">
              Bait-ul-Nafees Collection
            </span>
            <h2 className="fw-bold mb-1 fs-1">
              Product Collection
            </h2>
            <p className="text-muted fs-5 mb-0">
              Explore our premium men's fashion and grooming products.
            </p>
          </div>
          <div>
            <button
              className="btn btn-brand-dark fw-bold rounded-pill px-4 py-3 d-flex align-items-center gap-2"
              data-bs-toggle="modal"
              data-bs-target="#addProductModal">
              <i aria-hidden="true" className="bi bi-plus-lg"></i>
              Add New Product
            </button>
          </div>
        </div>

        {groups.map(group => (
          <div className="mb-5" key={group.title}>
            <div className="category-header">
              <h3>{group.title}</h3>
              <span>{group.label} · Scroll →</span>
            </div>
            <div className="horizontal-scroll-row">
              {products
                .filter(product => group.categories.includes(product.category))
                .map(product => (
                  <ProductCard key={product.id} isNew={product === products[0]} product={product} onAdd={onAdd} disabled={savingCart} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
