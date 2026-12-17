import { Link } from 'react-router-dom'
import StatBox from '../components/StatBox'
import './Home.css'
import LiveClock from '../components/LiveClock'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <LiveClock label="PitchIQ Live" />
          <p className="hero-tag">⚡ AI Powered Cricket Analytics</p>
          <h1>
            Predict the <span>Score.</span>
            <br />
            Predict the <span>Win.</span>
          </h1>
          <p className="hero-text">
            PitchIQ uses machine learning to forecast the final score and
            winning chances of a T20 match, ball by ball.
          </p>
          <div className="hero-buttons">
            <Link to="/predict" className="btn btn-primary">Try Predictor</Link>
            <Link to="/insights" className="btn btn-outline">View Insights</Link>
          </div>
        </div>
      </section>

      <section className="container stats">
        <StatBox number="3" label="ML Models" />
        <StatBox number="5.8K" label="Matches Analysed" />
        <StatBox number="84%" label="Win Accuracy" />
        <StatBox number="Live" label="Predictions" />
      </section>

      <section className="section container">
        <h2 className="section-title">Why <span>PitchIQ?</span></h2>
        <p className="section-sub">Everything you need to understand a T20 match.</p>

        <div className="features">
          <div className="feature-card">
            <h3>📈 Score Prediction</h3>
            <p>Estimates the final total using runs, overs and wickets.</p>
          </div>
          <div className="feature-card">
            <h3>🏆 Win Probability</h3>
            <p>Shows the chance of winning with a clear percentage.</p>
          </div>
          <div className="feature-card">
            <h3>🧠 Smart Models</h3>
            <p>Linear, logistic regression and a neural network compared.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home