import './Retreats.css';

const retreats = [
  {
    title: 'Lakehouse Retreat',
    location: 'Granbury, Texas',
    duration: '1 Night',
    date: 'Coming Soon',
    description: 'Escape to a peaceful lakehouse for a day of yoga, meditation, and relaxation by the water.',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600&h=400&fit=crop',
    price: '$250'
  },
  {
    title: 'Yoga Workshop',
    location: 'Plano, Texas',
    duration: '1 Day',
    date: 'Coming Soon',
    description: 'A full-day immersive workshop to deepen your practice, learn new techniques, and connect with community.',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&h=400&fit=crop',
    price: '$75'
  }
];

function Retreats() {
  return (
    <section id="retreats" className="retreats">
      <div className="retreats-container">
        <span className="retreats-label">Retreats</span>
        <h2 className="retreats-title">Transformative Experiences</h2>
        <p className="retreats-subtitle">
          Step away from the everyday and immerse yourself in wellness
        </p>

        <div className="retreats-grid">
          {retreats.map((retreat, index) => (
            <div key={index} className="retreat-card">
              <div className="retreat-image-container">
                <img 
                  src={retreat.image} 
                  alt={retreat.title}
                  className="retreat-image"
                  loading="lazy"
                />
                <div className="retreat-date-badge">{retreat.date}</div>
              </div>
              <div className="retreat-content">
                <div className="retreat-meta">
                  <span className="retreat-location">{retreat.location}</span>
                  <span className="retreat-duration">{retreat.duration}</span>
                </div>
                <h3 className="retreat-title">{retreat.title}</h3>
                <p className="retreat-description">{retreat.description}</p>
                <div className="retreat-footer">
                  <span className="retreat-price">{retreat.price}</span>
                  <button className="retreat-cta">Learn More</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Retreats;
