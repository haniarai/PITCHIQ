import ProgressBar from '../components/ProgressBar'
import { models, features } from '../data/models'
import './Insights.css'

function Insights() {
  const best = models.reduce((a, b) => (a.value > b.value ? a : b))

  return (
    <section className="section container">
      <h2 className="section-title">Model <span>Insights</span></h2>
      <p className="section-sub">
        How our machine learning models perform and what drives the predictions.
      </p>

      <p className="sample-note">
        ⚠️ Sample values for now. Real results will appear after model training.
      </p>

      <div className="model-grid">
        {models.map((m) => (
          <div className="model-card" key={m.id}>
            <div className="model-icon">{m.icon}</div>
            <h3>{m.name}</h3>
            <p className="model-task">{m.task}</p>
            <h2 className="model-value">{m.value}%</h2>
            <small>{m.metric}</small>
          </div>
        ))}
      </div>

      <div className="insight-layout">
        <div className="insight-box">
          <h3>Model Comparison</h3>
          {models.map((m) => (
            <ProgressBar key={m.id} label={m.name} value={m.value} />
          ))}
          <p className="best-model">
            🥇 Best model: <strong>{best.name}</strong>
          </p>
        </div>

        <div className="insight-box">
          <h3>What Matters Most?</h3>
          {features.map((f) => (
            <ProgressBar key={f.id} label={f.name} value={f.importance} />
          ))}
        </div>
      </div>

      <div className="insight-box table-box">
        <h3>Detailed Results</h3>
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Task</th>
              <th>Metric</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {models.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.task}</td>
                <td>{m.metric}</td>
                <td className="score-cell">{m.value}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Insights