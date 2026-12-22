import { useNavigate } from 'react-router-dom';
import Button from '../UI/Button';

export default function HeroSection({ heading, subheading, buttonText }) {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h2>{heading}</h2>
        <p>{subheading}</p>
        <Button
          variant="hero"
          text={buttonText}
          onClick={() => navigate('/catalog')}
        />
      </div>
    </section>
  );
}