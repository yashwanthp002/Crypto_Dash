import './index.css'

const featuresData = [
  {
    id: 1,
    title: 'Vision',
    description: 'To revolutionize the financial ecosystem using blockchain technology.',
    icon: '👁️',
  },
  {
    id: 2,
    title: 'Mission',
    description: 'Empowering users with secure, scalable, and decentralized solutions.',
    icon: '🚀',
  },
  {
    id: 3,
    title: 'Values',
    description: 'Transparency, trust, and innovation are at the core of our platform.',
    icon: '💎',
  },
  {
    id: 4,
    title: 'Security',
    description: 'Ensuring top-level protection with advanced cryptographic systems.',
    icon: '🔒',
  },
]

const Features = () => {
  return (
    <section className="features" id="features">
      <h1 className="features-title">Our Features</h1>

      <div className="features-container">
        {featuresData.map(feature => (
          <div key={feature.id} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h2 className="feature-title">{feature.title}</h2>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features