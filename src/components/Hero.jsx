import heroImage from '../assets/hero.png';
import './Hero.css';

function Hero() {
  const scrollToOfferings = () => {
    const element = document.getElementById('offerings');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-image-container">
        <img src={heroImage} alt="Rasika practicing yoga" className="hero-image" />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">Find Your Flow</h1>
        <p className="hero-subtitle">
          Discover inner peace through yoga classes, transformative retreats, 
          and guided wellness experiences
        </p>
        <button className="hero-cta" onClick={scrollToOfferings}>
          Discover
        </button>
      </div>
    </section>
  );
}

export default Hero;
