import './PredictionResult.css'

function PredictionResult({ result, loading }) {
  if (loading) {
    return (
      <div className="result-card result-empty">
        <p>🏏 Calculating prediction...</p>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="result-card result-empty">
        <p>📊 Enter the match details and press "Predict".</p>
      </div>
    )
  }

  // ---------- Doosri innings (chase): jeetne ke chances ----------
  if (result.mode === 'chase') {
    let verdict = 'Balanced chase'
    if (result.winProbability >= 60) verdict = 'Chase on track 💪'
    if (result.winProbability <= 40) verdict = 'Under pressure ⚠️'

    return (
      <div className="result-card">
        <p className="result-label">Win Probability (Chasing Team)</p>
        <h2 className="result-score">{result.winProbability}%</h2>

        <div className="bar">
          <div
            className="bar-fill"
            style={{ width: `${result.winProbability}%` }}
          ></div>
        </div>

        <p className="verdict">{verdict}</p>

        <div className="result-stats">
          <div>
            <strong>{result.runsNeeded}</strong>
            <small>Runs needed</small>
          </div>
          <div>
            <strong>{result.ballsLeft}</strong>
            <small>Balls left</small>
          </div>
          <div>
            <strong>{result.requiredRate}</strong>
            <small>Required rate</small>
          </div>
          <div>
            <strong>{result.currentRate}</strong>
            <small>Current rate</small>
          </div>
        </div>
      </div>
    )
  }

  // ---------- Pehli innings: final score ----------
  let verdict = 'Par score'
  if (result.finalScore >= 180) verdict = 'Big total on the board 🔥'
  if (result.finalScore < 150) verdict = 'Below par score ⚠️'

  return (
    <div className="result-card">
      <p className="result-label">Predicted Final Score</p>
      <h2 className="result-score">{result.finalScore}</h2>

      <p className="verdict">{verdict}</p>

      <div className="result-stats">
        <div>
          <strong>{result.currentRate}</strong>
          <small>Current run rate</small>
        </div>
      </div>
    </div>
  )
}

export default PredictionResult
