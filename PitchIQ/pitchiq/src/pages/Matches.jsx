import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MatchCard from '../components/MatchCard'
import { matches } from '../data/matches'
import './Matches.css'

function Matches() {
  const [search, setSearch] = useState('')
  const [tournament, setTournament] = useState('All')
  const navigate = useNavigate()

  const filtered = matches.filter((m) => {
    const text = (m.teamA + ' ' + m.teamB).toLowerCase()
    const matchesSearch = text.includes(search.toLowerCase())
    const matchesTournament = tournament === 'All' || m.tournament === tournament
    return matchesSearch && matchesTournament
  })

  function handlePredict(match) {
    navigate('/predict', {
      state: {
        preset: {
          runs: String(match.runs),
          overs: String(match.overs),
          wickets: String(match.wickets),
          last5: String(match.last5),
        },
      },
    })
  }

  return (
    <section className="section container">
      <h2 className="section-title">Recent <span>Matches</span></h2>
      <p className="section-sub">
        Pick a match and see what PitchIQ predicts from its situation.
      </p>

      <div className="match-filters">
        <input
          type="text"
          placeholder="Search team..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">
          {['All', 'PSL', 'T20 World Cup'].map((t) => (
            <button
              key={t}
              className={tournament === t ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setTournament(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="no-match">No matches found. 🏏</p>
      ) : (
        <div className="match-grid">
          {filtered.map((m) => (
            <MatchCard key={m.id} match={m} onPredict={handlePredict} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Matches