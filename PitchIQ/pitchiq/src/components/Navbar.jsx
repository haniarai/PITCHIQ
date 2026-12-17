import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">
          Pitch<span>IQ</span> 🏏
        </Link>

        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/predict">Predict</NavLink></li>
          <li><NavLink to="/matches">Matches</NavLink></li>
          <li><NavLink to="/insights">Insights</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>

        <Link to="/predict" className="btn btn-primary nav-btn">
          Try Predictor
        </Link>
      </div>
    </nav>
  )
}

export default Navbar