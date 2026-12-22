export default function TestimonialCard({
  authorName,
  authorRole,
  avatar,
  text,
  date,
}) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-top">
        <div className="testimonial-user">
          <img src={avatar} alt={authorName} className="testimonial-avatar" />
          <div>
            <div className="testimonial-name">{authorName}</div>
            <div className="testimonial-role">{authorRole}</div>
          </div>
        </div>
        <div className="testimonial-stars">★★★★★</div>
      </div>

      <p className="testimonial-text">{text}</p>

      <div className="testimonial-footer">
        <span>{date}</span>
        <span className="verified-badge">✓ Проверенный отзыв</span>
      </div>
    </article>
  );
}