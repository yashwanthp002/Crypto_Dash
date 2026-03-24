import './index.css'

const statsData = [
  {
    id: 1,
    label: 'Transactions per second',
    value: '200,000+',
  },
  {
    id: 2,
    label: 'Countries',
    value: '36+',
  },
  {
    id: 3,
    label: 'Trades per day',
    value: '1M+',
  },
]

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        {/* Left Content */}
        <div className="hero-text">
          <h1 className="hero-title">
            Pinnacle of Crypto Communities
          </h1>

          <p className="hero-description">
            Embark on a Financial Revolution with Ultrapro Blockchain. 
            Empowering communities with secure and scalable crypto solutions.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Contact Us</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img
            src="https://res.cloudinary.com/dy1lfg1dp/image/upload/v1700000000/crypto-hero.png"
            alt="hero"
          />
        </div>
      </div>

      {/* 🔥 Stats Section */}
      <div className="stats-container">
        {statsData.map(each => (
          <div key={each.id} className="stat-card">
            <h1 className="stat-value">{each.value}</h1>
            <p className="stat-label">{each.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero