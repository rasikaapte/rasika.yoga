import { useState } from 'react';
import './RetreatVote.css';

const destinations = [
  {
    id: 'bali',
    name: 'Bali, Indonesia',
    description: 'Spiritual temples, rice terraces, and world-class wellness retreats.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop'
  },
  {
    id: 'costa-rica',
    name: 'Costa Rica',
    description: 'Lush rainforests, beautiful beaches, and pure nature immersion.',
    image: 'https://images.unsplash.com/photo-1518259102261-b40117eabbc9?w=400&h=300&fit=crop'
  },
  {
    id: 'mexico',
    name: 'Mexico',
    description: 'Ancient Mayan culture, cenotes, and vibrant coastal energy.',
    image: 'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=400&h=300&fit=crop'
  },
  {
    id: 'india',
    name: 'India',
    description: 'The birthplace of yoga. Sacred ashrams, Rishikesh, and ancient wisdom.',
    image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=300&fit=crop'
  }
];

function RetreatVote() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = (destinationId) => {
    setSelectedDestination(destinationId);
  };

  const submitVote = () => {
    if (selectedDestination) {
      setHasVoted(true);
    }
  };

  return (
    <section className="retreat-vote">
      <div className="retreat-vote-container">
        <span className="retreat-vote-label">Help Us Decide</span>
        <h2 className="retreat-vote-title">Where Should We Go Next?</h2>
        <p className="retreat-vote-subtitle">
          Vote for your dream retreat destination for 2027
        </p>

        <div className="destinations-grid">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className={`destination-card ${selectedDestination === destination.id ? 'selected' : ''} ${hasVoted ? 'voted' : ''}`}
              onClick={() => !hasVoted && handleVote(destination.id)}
            >
              <div className="destination-image-container">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="destination-image"
                />
                {selectedDestination === destination.id && (
                  <div className="selected-badge">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="white"/>
                      <path d="M8 12L11 15L16 9" stroke="#2d4a3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
              <div className="destination-content">
                <h3 className="destination-name">{destination.name}</h3>
                <p className="destination-description">{destination.description}</p>
              </div>
            </div>
          ))}
        </div>

        {!hasVoted ? (
          <button
            className={`vote-submit ${selectedDestination ? 'active' : ''}`}
            onClick={submitVote}
            disabled={!selectedDestination}
          >
            Submit My Vote
          </button>
        ) : (
          <div className="vote-thanks">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#2d4a3e" strokeWidth="2"/>
              <path d="M8 12L11 15L16 9" stroke="#2d4a3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p>Thank you for voting! We'll announce the winning destination soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default RetreatVote;
