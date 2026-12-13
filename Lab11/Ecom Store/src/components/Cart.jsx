export default function Cart({ items, onChange }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="offcanvas offcanvas-end border-0" tabIndex="-1"
      id="cartOffcanvas" aria-labelledby="cartTitle">
      <div className="offcanvas-header border-bottom p-4">
        <h2 id="cartTitle" className="offcanvas-title fs-5 fw-bold">
          <i aria-hidden="true" className="bi bi-bag me-2" />
          Your Shopping Cart
        </h2>
        <button className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close cart" />
      </div>
      <div className="offcanvas-body d-flex flex-column p-4">
        {items.length === 0 && <p>Your cart is empty.</p>}

        {items.map(item => (
          <div key={item.id} className="d-flex gap-3 mb-3 border-bottom pb-3">
            <img src={item.image} className="rounded cart-image" alt="" />
            <div className="flex-grow-1">
              <strong className="text-break">{item.name}</strong>
              <p className="text-muted small mb-2">
                Rs. {item.price.toLocaleString('en-PK')} × {item.quantity}
              </p>
              <div className="btn-group btn-group-sm">
                <button className="btn btn-outline-secondary" aria-label={'Decrease ' + item.name}
                  onClick={() => onChange(item.id, item.quantity - 1)}>−</button>
                <button className="btn btn-outline-secondary" aria-label={'Increase ' + item.name}
                  onClick={() => onChange(item.id, item.quantity + 1)}>+</button>
                <button className="btn btn-outline-secondary"
                  onClick={() => onChange(item.id, 0)}>Remove</button>
              </div>
            </div>
            <strong className="small">Rs. {(item.price * item.quantity).toLocaleString('en-PK')}</strong>
          </div>
        ))}

        <div className="border-top pt-3 mt-auto">
          <div className="d-flex justify-content-between fw-bold fs-5 mb-3" aria-live="polite">
            <span>Subtotal:</span>
            <span>Rs. {total.toLocaleString('en-PK')}</span>
          </div>
          <button className="btn btn-brand-dark w-100 py-3 fw-bold rounded-3"
            disabled={!items.length}
            onClick={() => window.alert('Demo checkout only. No payment or order has been submitted.')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}
