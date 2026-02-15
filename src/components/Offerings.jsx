import classesTileImage from '../assets/classes-tile.png';
import retreatsTileImage from '../assets/retreats-tile.png';
import videosTileImage from '../assets/videos-tile.png';
import './Offerings.css';

const offerings = [
  {
    id: 'classes',
    title: 'Classes',
    description: 'Join weekly yoga sessions designed for all levels, from gentle flows to dynamic vinyasa.',
    image: classesTileImage,
    link: '#classes',
    imagePosition: 'center center'
  },
  {
    id: 'retreats',
    title: 'Retreats',
    description: 'Immersive wellness retreats in stunning locations to deepen your practice and rejuvenate.',
    image: retreatsTileImage,
    link: '#retreats',
    imagePosition: 'center bottom'
  },
  {
    id: 'videos',
    title: 'Videos',
    description: 'Access on-demand classes and tutorials to practice anytime, anywhere at your own pace.',
    image: videosTileImage,
    link: '#resources',
    imagePosition: 'center center'
  }
];

function Offerings() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="offerings" className="offerings">
      <div className="offerings-container">
        <h2 className="offerings-title">Explore My Offerings</h2>
        <p className="offerings-subtitle">
          Choose your path to wellness and transformation
        </p>
        <div className="offerings-grid">
          {offerings.map((offering) => (
            <div 
              key={offering.id} 
              className="offering-card"
              onClick={() => scrollToSection(offering.link)}
            >
              <div className="offering-image-container">
                <img 
                  src={offering.image} 
                  alt={offering.title}
                  className="offering-image"
                  style={{ objectPosition: offering.imagePosition }}
                  loading="lazy"
                />
                <div className="offering-overlay"></div>
              </div>
              <div className="offering-content">
                <h3 className="offering-name">{offering.title}</h3>
                <p className="offering-description">{offering.description}</p>
                <span className="offering-link">
                  Learn More
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 16 16" 
                    fill="none"
                  >
                    <path 
                      d="M6 12L10 8L6 4" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Offerings;
