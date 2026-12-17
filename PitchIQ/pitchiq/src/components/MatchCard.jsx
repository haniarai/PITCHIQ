import './MatchCard.css'

function MatchCard({ match, onPredict }) {
  return (
    <div className="match-card">
      <span className="match-tag">{match.tournament}</span>

      <h3 className="match-teams">
        {match.teamA} <span>vs</span> {match.teamB}
      </h3>
      <p className="match-venue">📍 {match.venue}</p>

      <div className="match-stats">
        <div>
          <strong>{match.runs}/{match.wickets}</strong>
          <small>Score</small>
        </div>
        <div>
          <strong>{match.overs}</strong>
          <small>Overs</small>
        </div>
        <div>
          <strong>{match.last5}</strong>
          <small>Last 5</small>
        </div>
      </div>

      <p className="match-result">{match.result}</p>

      <button className="btn btn-outline match-btn" onClick={() => onPredict(match)}>
        Predict this match
      </button>
    </div>
  )
}

export default MatchCard