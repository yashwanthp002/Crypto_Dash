import {useEffect, useState} from 'react'
import './index.css'

const Solutions = () => {
  const [solutions, setSolutions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSolutions = async () => {
      try {
        const response = await fetch(
          'https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/6700d26f-7f30-458e-a1e0-ff17612b1d96_solution.json'
        )
        const data = await response.json()

        // Adjust based on API structure
        const formattedData = data.solutions || data

        setSolutions(formattedData)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    }

    fetchSolutions()
  }, [])

  return (
    <section className="solutions" id="solutions">
      <h1 className="solutions-title">Solutions</h1>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="solutions-container">
          {solutions.map((item, index) => (
            <div key={index} className="solution-card">
              <h2 className="solution-name">
                {item.name || item.title}
              </h2>

              <p className="solution-description">
                {item.description}
              </p>

              <button className="solution-btn">
                Explore More
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Solutions