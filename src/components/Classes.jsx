import './Classes.css';

const classTypes = [
  {
    name: 'Group: Vinyasa Flow',
    level: 'All Levels',
    duration: '60 min',
    description: 'Join a community practice with dynamic sequences linking breath and movement.',
    schedule: 'At X Studio'
  },
  {
    name: 'Group: Gentle Yoga',
    level: 'All Levels',
    duration: '60 min',
    description: 'A welcoming group class focusing on relaxation and mindful movement.',
    schedule: 'At X Studio'
  },
  {
    name: 'Private: Vinyasa Flow',
    level: 'All Levels',
    duration: '60 min',
    description: 'Dynamic sequences linking breath with movement for strength and flexibility.',
    schedule: 'Mon, Wed, Fri'
  },
  {
    name: 'Private: Gentle Yoga',
    level: 'Beginner',
    duration: '75 min',
    description: 'Slow-paced practice focusing on relaxation, stretching, and mindful breathing.',
    schedule: 'Tue, Thu'
  },
  {
    name: 'Private: Pranayam Course',
    level: 'All Levels',
    duration: '60 min',
    description: 'Learn ancient breathing techniques to calm the mind, increase energy, and enhance overall well-being.',
    schedule: 'Sat, Sun'
  },
  {
    name: 'Private: Restorative',
    level: 'All Levels',
    duration: '90 min',
    description: 'Deep relaxation with supported poses held for extended periods.',
    schedule: 'Sunday'
  },
  {
    name: 'Private: Yoga Sculpt',
    level: 'All Levels',
    duration: '60 min',
    description: 'A fusion of yoga and strength training to tone and sculpt your body.',
    schedule: 'By Appointment'
  }
];

function Classes() {
  return (
    <section id="classes" className="classes">
      <div className="classes-container">
        <span className="classes-label">Classes</span>
        <h2 className="classes-title">Find Your Perfect Practice</h2>
        <p className="classes-subtitle">
          Choose from a variety of class styles designed to meet your needs and goals
        </p>
        
        <div className="classes-grid">
          {classTypes.map((classItem, index) => (
            <div key={index} className="class-card">
              <div className="class-header">
                <h3 className="class-name">{classItem.name}</h3>
                <span className="class-level">{classItem.level}</span>
              </div>
              <p className="class-description">{classItem.description}</p>
              <div className="class-details">
                <div className="class-detail">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M8 5V8L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>{classItem.duration}</span>
                </div>
                <div className="class-detail">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="3" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M2 6H14" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M5 1V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M11 1V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>{classItem.schedule}</span>
                </div>
              </div>
              <button className="class-cta">Book Class</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Classes;
