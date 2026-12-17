import PropTypes from 'prop-types'
import './StatBox.css'

function StatBox({ number, label = 'Stat' }) {
  return (
    <div className="stat-box">
      <h3>{number}</h3>
      <p>{label}</p>
    </div>
  )
}

StatBox.propTypes = {
  number: PropTypes.string.isRequired,
  label: PropTypes.string,
}

export default StatBox