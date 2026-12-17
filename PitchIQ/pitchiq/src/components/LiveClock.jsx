import { Component } from 'react'
import PropTypes from 'prop-types'
import './LiveClock.css'

class LiveClock extends Component {
  constructor(props) {
    super(props)
    this.state = { time: new Date(), is24: true }
    this.toggleFormat = this.toggleFormat.bind(this)
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: new Date() })
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  toggleFormat() {
    this.setState((prev) => ({ is24: !prev.is24 }))
  }

  render() {
    const { label } = this.props
    const { time, is24 } = this.state
    const text = time.toLocaleTimeString(is24 ? 'en-GB' : 'en-US')

    return (
      <div className="clock">
        <small>{label}</small>
        <strong>{text}</strong>
        <button className="clock-btn" onClick={this.toggleFormat}>
          {is24 ? 'Switch to 12h' : 'Switch to 24h'}
        </button>
      </div>
    )
  }
}

LiveClock.propTypes = {
  label: PropTypes.string,
}

LiveClock.defaultProps = {
  label: 'Match Time',
}

export default LiveClock