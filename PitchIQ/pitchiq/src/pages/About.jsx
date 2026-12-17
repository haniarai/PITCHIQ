import './About.css'

const techStack = ['React', 'Vite', 'React Router', 'Python', 'NumPy', 'scikit-learn', 'TensorFlow', 'Flask']

const steps = [
  { id: 1, title: 'Enter Match Data', text: 'Runs, overs, wickets and last 5 overs runs.' },
  { id: 2, title: 'Model Processes It', text: 'Trained ML models analyse the situation.' },
  { id: 3, title: 'Get Prediction', text: 'Final score and win probability appear instantly.' },
]

const roadmap = [
  { id: 1, phase: 'Phase 1', title: 'React Frontend', status: 'Done ✅' },
  { id: 2, phase: 'Phase 2', title: 'Machine Learning Models', status: 'In progress 🔧' },
  { id: 3, phase: 'Phase 3', title: 'Flask API + Database + Login', status: 'Planned 🚀' },
]

function About() {
  return (
    <section className="section container">
      <h2 className="section-title">About <span>PitchIQ</span></h2>
      <p className="section-sub">
        A full-stack machine learning web app for T20 cricket analytics.
      </p>

      <div className="about-text">
        <p>
          PitchIQ predicts the final score and winning chances of a T20 match
          from its live situation. It combines a modern React interface with
          machine learning models trained on historical match data.
        </p>
      </div>

      <h3 className="about-heading">How It Works</h3>
      <div className="steps-grid">
        {steps.map((s) => (
          <div className="step-card" key={s.id}>
            <div className="step-number">{s.id}</div>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>

      <h3 className="about-heading">Tech Stack</h3>
      <div className="chips">
        {techStack.map((t) => (
          <span className="chip" key={t}>{t}</span>
        ))}
      </div>

      <h3 className="about-heading">Roadmap</h3>
      <div className="roadmap">
        {roadmap.map((r) => (
          <div className="road-item" key={r.id}>
            <span className="road-phase">{r.phase}</span>
            <strong>{r.title}</strong>
            <span className="road-status">{r.status}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About