import './TechStack.css'

const techCategories = [
  {
    title: 'Mobile',
    icon: '📱',
    techs: [
      { name: 'React Native', description: 'Expo Bare Workflow' },
      { name: 'TypeScript', description: 'Type Safety' },
      { name: 'Zustand', description: 'State Management' },
      { name: 'React Query', description: 'Server State' },
      { name: 'React Navigation', description: 'Navigation' },
    ]
  },
  {
    title: 'Backend',
    icon: '⚙️',
    techs: [
      { name: 'FastAPI', description: 'Python Web Framework' },
      { name: 'PostgreSQL', description: 'Relational Database' },
      { name: 'Firebase', description: 'Push Notifications' },
      { name: 'JWT', description: 'Authentication' },
    ]
  },
  {
    title: 'Infrastructure',
    icon: '☁️',
    techs: [
      { name: 'Railway', description: 'Backend Hosting' },
      { name: 'Vercel', description: 'Web Deployment' },
      { name: 'AWS S3', description: 'File Storage' },
    ]
  }
]

const TechStack = () => {
  return (
    <section id="tech" className="tech section">
      <div className="container">
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-subtitle">
          Stable and scalable architecture built with modern technologies
        </p>
        
        <div className="tech__grid">
          {techCategories.map((category, index) => (
            <div 
              key={category.title} 
              className="tech__category card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="tech__category-header">
                <span className="tech__category-icon">{category.icon}</span>
                <h3 className="tech__category-title">{category.title}</h3>
              </div>
              
              <ul className="tech__list">
                {category.techs.map((tech) => (
                  <li key={tech.name} className="tech__item">
                    <span className="tech__name">{tech.name}</span>
                    <span className="tech__description">{tech.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack
