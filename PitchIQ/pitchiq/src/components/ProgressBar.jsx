import './ProgressBar.css'

function ProgressBar({ label, value }) {
  return (
    <div className="pbar">
      <div className="pbar-top">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="pbar-track">
        <div className="pbar-fill" style={{ width: `${value}%` }}></div>
      </div>
    </div>
  )
}

export default ProgressBar