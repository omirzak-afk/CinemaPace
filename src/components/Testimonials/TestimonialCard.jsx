export default function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__top">
        <div className="testimonial-card__user">
          <img src={avatar} alt={authorName} className="testimonial-card__avatar" />
          <div>
            <div className="testimonial-card__name">{authorName}</div>
            <div className="testimonial-card__role">{authorRole}</div>
          </div>
        </div>
        <div className="testimonial-card__stars">★★★★★</div>
      </div>

      <p className="testimonial-card__text">{text}</p>

      <div className="testimonial-card__footer">
        <span>{date}</span>
        <span className="testimonial-card__verified">✓ Проверенный отзыв</span>
      </div>
    </article>
  );
}
