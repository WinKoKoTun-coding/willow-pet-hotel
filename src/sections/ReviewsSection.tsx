import { Star } from "lucide-react";
import { reviews } from "../data/reviews";

export function ReviewsSection() {
  return (
    <section className="section reviews-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Reviews</p>
          <h2>Specific updates are what families remember.</h2>
        </div>

        <div className="card-grid review-grid">
          {reviews.map((review) => (
            <article key={review.owner} className="review-card">
              <div className="stars" aria-label="5 star review">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <blockquote>{review.quote}</blockquote>
              <p>
                <strong>{review.owner}</strong>
                <span>{review.pet}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
