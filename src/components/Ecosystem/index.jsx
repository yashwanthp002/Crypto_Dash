import './index.css'

const ecosystemData = [
  {
    id: 1,
    title: 'Protoken',
    description:
      'A powerful digital asset designed to enable seamless transactions and decentralized finance.',
    image:
      'https://cdn-icons-png.flaticon.com/512/825/825519.png',
  },
  {
    id: 2,
    title: 'Stake UPRO',
    description:
      'Earn rewards by staking your UPRO tokens with secure and scalable blockchain technology.',
    image:
      'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  },
  {
    id: 3,
    title: 'UPRO Bazaar',
    description:
      'A decentralized marketplace for trading digital assets with transparency and trust.',
    image:
      'https://cdn-icons-png.flaticon.com/512/3081/3081559.png',
  },
]

const Ecosystem = () => {
  return (
    <section className="ecosystem" id="ecosystem">
      <h1 className="ecosystem-title">Ecosystem</h1>

      <div className="ecosystem-container">
        {ecosystemData.map(item => (
          <div key={item.id} className="ecosystem-card">
            <img
              src={item.image}
              alt={item.title}
              className="ecosystem-image"
            />

            <h2 className="ecosystem-card-title">
              {item.title}
            </h2>

            <p className="ecosystem-description">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Ecosystem