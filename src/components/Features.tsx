import './Features.css'

const features = [
  {
    icon: '🎯',
    title: 'Easy Event Creation',
    description: 'Create new meetups and invite friends with just a few taps. Easily set location, time, and participant limits.'
  },
  {
    icon: '🔍',
    title: 'Smart Event Search',
    description: 'Find the perfect meetup for you based on interests, location, and time. AI-powered recommendations for better accuracy.'
  },
  {
    icon: '👤',
    title: 'Personalized Profiles',
    description: 'Share your interests through social profiles and connect with people who have similar tastes.'
  },
  {
    icon: '🔔',
    title: 'Real-time Notifications',
    description: 'Never miss important updates about meetup schedules, new participants, and messages with real-time alerts.'
  },
  {
    icon: '💬',
    title: 'Group Chat',
    description: 'Communicate with meetup participants in real-time. Share photos and locations for more convenient coordination.'
  },
  {
    icon: '📍',
    title: 'Location-based Services',
    description: 'Easily discover nearby meetups and manage your schedule smartly with travel time considerations.'
  }
]

const Features = () => {
  return (
    <section id="features" className="features section">
      <div className="features__bg-shapes" aria-hidden="true">
        <div className="features__shape features__shape--1"></div>
        <div className="features__shape features__shape--2"></div>
        <div className="features__shape features__shape--3"></div>
      </div>

      <div className="container features__content">
        <h2 className="section-title">Key Features</h2>
        <p className="section-subtitle">
          Experience easier and more enjoyable meetups with IEUM's unique features
        </p>
        
        <div className="features__grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="features__card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="features__icon">{feature.icon}</div>
              <h3 className="features__title">{feature.title}</h3>
              <p className="features__description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
