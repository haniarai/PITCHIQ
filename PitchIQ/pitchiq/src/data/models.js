export const models = [
  { id: 1, name: 'Linear Regression', task: 'Final score prediction', metric: 'R² Score', value: 80, icon: '📈' },
  { id: 2, name: 'Polynomial Regression', task: 'Final score prediction', metric: 'R² Score', value: 81, icon: '🧠' },
  { id: 3, name: 'Logistic Regression', task: 'Win prediction (chase)', metric: 'Accuracy', value: 84, icon: '🏆' },
]

export const features = [
  { id: 1, name: 'Current runs', importance: 100 },
  { id: 2, name: 'Overs completed', importance: 57 },
  { id: 3, name: 'Wickets lost', importance: 35 },
  { id: 4, name: 'Runs in last 5 overs', importance: 6 },
  { id: 5, name: 'Current run rate', importance: 75 },
  { id: 6, name: 'Projected score', importance: 75 },
]