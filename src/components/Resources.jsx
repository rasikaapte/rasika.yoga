import './Resources.css';

const resources = [
  {
    title: 'Morning Flow Series',
    type: 'Video Course',
    duration: '8 videos',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
    access: 'Free'
  },
  {
    title: 'Meditation for Beginners',
    type: 'Audio Guide',
    duration: '10 sessions',
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=400&h=250&fit=crop',
    access: 'Free'
  },
  {
    title: 'Yoga Foundations',
    type: 'E-Book',
    duration: '45 pages',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop',
    access: 'Free'
  },
  {
    title: 'Advanced Asana Library',
    type: 'Video Library',
    duration: '30+ videos',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop',
    access: 'Premium'
  }
];

function Resources() {
  return (
    <section id="resources" className="resources">
      <div className="resources-container">
        <span className="resources-label">Resources</span>
        <h2 className="resources-title">Learn & Practice Anywhere</h2>
        <p className="resources-subtitle">
          Access free guides, videos, and tools to support your practice
        </p>

        <div className="resources-grid">
          {resources.map((resource, index) => (
            <div key={index} className="resource-card">
              <div className="resource-image-container">
                <img 
                  src={resource.image} 
                  alt={resource.title}
                  className="resource-image"
                  loading="lazy"
                />
                <span className={`resource-badge ${resource.access.toLowerCase()}`}>
                  {resource.access}
                </span>
              </div>
              <div className="resource-content">
                <span className="resource-type">{resource.type}</span>
                <h3 className="resource-title">{resource.title}</h3>
                <div className="resource-footer">
                  <span className="resource-duration">{resource.duration}</span>
                  <button className="resource-cta">Access Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resources;
