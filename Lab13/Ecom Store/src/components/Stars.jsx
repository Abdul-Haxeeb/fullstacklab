export default function Stars({ rating }) {
  return (
    <span className="star-rating" role="img" aria-label={rating + ' out of 5 stars'}>
      {[1, 2, 3, 4, 5].map(star => (
        <i key={star} className={star <= rating ? 'bi bi-star-fill' : 'bi bi-star-half'} />
      ))}
    </span>
  )
}
