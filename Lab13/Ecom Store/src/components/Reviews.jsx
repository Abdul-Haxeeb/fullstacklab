import Stars from './Stars'

const reviews = [
  {
    name: 'Ahmed Hassan', initials: 'AH', rating: 5,
    text: 'The chain quality is really good and it looks exactly like the pictures. Packaging was also very nice.'
  },
  {
    name: 'Hamza Ali', initials: 'HA', rating: 5,
    text: 'Ordered the bracelet and grooming kit. Both products feel premium and delivery was quick.'
  },
  {
    name: 'Usman Shah', initials: 'US', rating: 4.5,
    text: 'I liked the simple designs. The ring and hand chain are both comfortable and stylish.'
  }
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-5 bg-white">
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="text-uppercase fw-bold small section-label">Customer Reviews</span>
          <h2 className="fw-bold fs-1">What Our Customers Say</h2>
          <p className="text-muted mb-0">Feedback from Bait-ul-Nafees customers.</p>
        </div>
        <div className="row g-4">
          {reviews.map(review => (
            <div key={review.name} className="col-md-4">
              <div className="review-card p-4 h-100 d-flex flex-column">
                <Stars rating={review.rating} />
                <p className="small fst-italic mt-2 flex-grow-1">“{review.text}”</p>
                <div className="d-flex align-items-center gap-3 pt-3 border-top">
                  <div className="review-avatar">{review.initials}</div>
                  <div>
                    <strong className="small d-block">{review.name}</strong>
                    <span className="text-muted small">Verified Buyer</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
