import aboutImage from '../assets/about.png';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <span className="about-label">About</span>
          <h2 className="about-title">Welcome to Your Yoga Journey</h2>
          <p className="about-text">
            I'm Rasika, a passionate yoga instructor dedicated to helping you discover 
            the transformative power of yoga. My approach combines traditional practices 
            with modern understanding of the body and mind.
          </p>
          <p className="about-text">
            Whether you're a complete beginner or an experienced practitioner, my classes 
            are designed to meet you where you are and guide you toward greater strength, 
            flexibility, and inner peace.
          </p>
          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Certification Hours in Rishikesh, India</span>
            </div>
            <div className="stat">
              <span className="stat-number">15</span>
              <span className="stat-label">Years Practicing</span>
            </div>
            <div className="stat">
              <span className="stat-number">3+</span>
              <span className="stat-label">Years Teaching</span>
            </div>
          </div>
        </div>
        <div className="about-image-container">
          <div className="about-image-wrapper">
            <img 
              src={aboutImage}
              alt="Rasika meditating in nature"
              className="about-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
