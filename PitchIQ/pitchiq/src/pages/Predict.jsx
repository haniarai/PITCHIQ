import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PredictionResult from '../components/PredictionResult'
import { predictMatch } from '../services/predictor'
import './Predict.css'

const emptyForm = { runs: '', overs: '', wickets: '', last5: '', target: '' }

function Predict() {
  const location = useLocation()
  const preset = location.state?.preset

  const [mode, setMode] = useState('score')
  const [form, setForm] = useState(preset ? { ...emptyForm, ...preset } : emptyForm)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('pitchiq-history')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('pitchiq-history', JSON.stringify(history))
  }, [history])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function changeMode(newMode) {
    setMode(newMode)
    setResult(null)
    setError('')
  }

  function fillExample() {
    if (mode === 'chase') {
      setForm({ runs: '90', overs: '12', wickets: '4', last5: '40', target: '160' })
    } else {
      setForm({ runs: '95', overs: '10', wickets: '2', last5: '52', target: '' })
    }
    setError('')
  }

  function deleteItem(id) {
    setHistory(history.filter((h) => h.id !== id))
  }

  function clearHistory() {
    setHistory([])
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const runs = Number(form.runs)
    const overs = Number(form.overs)
    const wickets = Number(form.wickets)
    const last5 = Number(form.last5)
    const target = Number(form.target)

    if (form.runs === '' || form.overs === '' || form.wickets === '' || form.last5 === '') {
      setError('Please fill all the fields.')
      return
    }
    if (mode === 'chase' && (form.target === '' || target <= 0)) {
      setError('Please enter the target score.')
      return
    }
    if (overs <= 0 || overs > 20) {
      setError('Overs must be between 0.1 and 20.')
      return
    }
    const ballsPart = Math.round((overs - Math.floor(overs)) * 10)
    if (ballsPart > 5) {
      setError('Digits after the dot are balls (0 to 5). Example: 10.3 means 10 overs 3 balls.')
      return
    }
    if (wickets < 0 || wickets > 10) {
      setError('Wickets must be between 0 and 10.')
      return
    }
    if (last5 > runs) {
      setError('Last 5 overs runs cannot be more than total runs.')
      return
    }

    setError('')
    setResult(null)
    setLoading(true)

    try {
      const data = await predictMatch({
        runs,
        overs,
        wickets,
        last5,
        target: mode === 'chase' ? target : undefined,
      })
      setResult(data)

      const entry = {
        id: Date.now(),
        mode: data.mode,
        runs,
        overs,
        wickets,
        target: mode === 'chase' ? target : null,
        finalScore: data.finalScore,
        winProbability: data.winProbability,
      }
      setHistory([entry, ...history])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section container">
      <h2 className="section-title">Match <span>Predictor</span></h2>
      <p className="section-sub">
        Predict the final score of the 1st innings, or the winning chances of a chase.
      </p>

      <div className="mode-switch">
        <button
          type="button"
          className={mode === 'score' ? 'mode-btn active' : 'mode-btn'}
          onClick={() => changeMode('score')}
        >
          1st Innings: Score
        </button>
        <button
          type="button"
          className={mode === 'chase' ? 'mode-btn active' : 'mode-btn'}
          onClick={() => changeMode('chase')}
        >
          2nd Innings: Chase
        </button>
      </div>

      <div className="predict-layout">
        <form className="predict-form" onSubmit={handleSubmit}>
          <h3>{mode === 'chase' ? 'Chase Situation' : 'Current Match Situation'}</h3>

          {mode === 'chase' && (
            <>
              <label>Target Score</label>
              <input
                type="number"
                name="target"
                placeholder="e.g. 165"
                value={form.target}
                onChange={handleChange}
              />
            </>
          )}

          <label>Current Runs</label>
          <input
            type="number"
            name="runs"
            placeholder="e.g. 95"
            value={form.runs}
            onChange={handleChange}
          />

          <label>Overs Completed</label>
          <input
            type="number"
            step="0.1"
            name="overs"
            placeholder="e.g. 10.3"
            value={form.overs}
            onChange={handleChange}
          />

          <label>Wickets Lost</label>
          <input
            type="number"
            name="wickets"
            placeholder="e.g. 2"
            value={form.wickets}
            onChange={handleChange}
          />

          <label>Runs in Last 5 Overs</label>
          <input
            type="number"
            name="last5"
            placeholder="e.g. 52"
            value={form.last5}
            onChange={handleChange}
          />

          {error && <p className="form-error">{error}</p>}

          <div className="form-buttons">
            <button type="submit" className="btn btn-primary">
              Predict
            </button>
            <button type="button" className="btn btn-outline" onClick={fillExample}>
              Try Example
            </button>
          </div>
        </form>

        <PredictionResult result={result} loading={loading} />
      </div>

      <div className="history">
        <div className="history-top">
          <h3>Prediction History</h3>
          {history.length > 0 && (
            <button className="history-clear" onClick={clearHistory}>
              Clear all
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="history-empty">No predictions yet.</p>
        ) : (
          <ul>
            {history.map((h) => (
              <li key={h.id} className="history-item">
                <span>
                  {h.runs}/{h.wickets} in {h.overs} ov
                  {h.mode === 'chase' ? `, chasing ${h.target}` : ''}
                </span>
                <strong>
                  {h.mode === 'chase'
                    ? `Win ${h.winProbability}%`
                    : `Score ${h.finalScore}`}
                </strong>
                <button onClick={() => deleteItem(h.id)}>✕</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default Predict
