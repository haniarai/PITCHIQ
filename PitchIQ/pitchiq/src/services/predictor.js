// Yeh file ab dummy formula nahi, asli Flask API (ML models) se baat karti hai.
const API_URL = 'http://localhost:5000/predict'

export async function predictMatch({ runs, overs, wickets, last5, target }) {
  let response

  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ runs, overs, wickets, last5, target }),
    })
  } catch (err) {
    throw new Error('Cannot reach the prediction server. Start it with: python api.py')
  }

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Prediction failed.')
  }

  return data
}
