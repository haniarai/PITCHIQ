import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h3 className="footer-logo">Pitch<span>IQ</span> 🏏</h3>
          <p>Predict the Score. Predict the Win.</p>
        </div>

        <ul className="footer-links">
          <li><Link to="/predict">Predict</Link></li>
          <li><Link to="/matches">Matches</Link></li>
          <li><Link to="/insights">Insights</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} PitchIQ. Built with React & Machine Learning.
      </p>
    </footer>
  )
}

export default Footer