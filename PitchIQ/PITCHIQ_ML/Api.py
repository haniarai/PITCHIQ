from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)

score_model = joblib.load("models/score_model.joblib")
win_model = joblib.load("models/win_model.joblib")

SCORE_FEATURES = ["runs", "overs", "wickets", "last5", "crr", "projected"]
WIN_FEATURES = ["runs_needed", "balls_left", "wickets", "crr", "rrr", "last5"]


@app.after_request
def allow_react(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "POST, GET, OPTIONS"
    return response


def overs_to_balls(overs):
    """10.3 ka matlab 10 over aur 3 ball = 63 balls."""
    whole = int(overs)
    balls = int(round((overs - whole) * 10))
    return whole * 6 + balls


@app.route("/health")
def health():
    return jsonify({"status": "ok"})

@app.route("/")
def home():
    return jsonify({"message": "PitchIQ API is running", "try": "/health"})

@app.route("/predict", methods=["POST", "OPTIONS"])
def predict():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(silent=True) or {}
    try:
        runs = float(data["runs"])
        overs = float(data["overs"])
        wickets = float(data["wickets"])
        last5 = float(data["last5"])
        target = data.get("target")
        target = float(target) if target not in (None, "") else None
    except (KeyError, TypeError, ValueError):
        return jsonify({"error": "Invalid or missing input values."}), 400

    balls_done = overs_to_balls(overs)
    if balls_done <= 0 or balls_done > 120:
        return jsonify({"error": "Overs must be between 0.1 and 20."}), 400
    if wickets < 0 or wickets > 10:
        return jsonify({"error": "Wickets must be between 0 and 10."}), 400

    overs_real = balls_done / 6          # 10.3 -> 10.5
    crr = runs / overs_real

    if target is None:
        projected = runs + crr * (20 - overs_real)
        row = pd.DataFrame([[runs, overs_real, wickets, last5, crr, projected]],
                           columns=SCORE_FEATURES)
        final_score = float(score_model.predict(row)[0])
        final_score = max(final_score, runs)     # score runs se kam nahi ho sakta
        return jsonify({
            "mode": "score",
            "finalScore": round(final_score),
            "winProbability": None,
            "currentRate": round(crr, 2),
        })

    runs_needed = target - runs
    balls_left = 120 - balls_done
    if runs_needed <= 0:
        win = 100
        rrr = 0.0
    elif balls_left <= 0 or wickets >= 10:
        win = 0
        rrr = 0.0
    else:
        rrr = min(runs_needed / (balls_left / 6), 30)    # notebook mein bhi 30 par roka tha
        row = pd.DataFrame([[runs_needed, balls_left, wickets, crr, rrr, last5]],
                           columns=WIN_FEATURES)
        win = round(float(win_model.predict_proba(row)[0][1]) * 100)
        win = min(99, max(1, win))

    return jsonify({
        "mode": "chase",
        "finalScore": None,
        "winProbability": win,
        "runsNeeded": max(0, round(runs_needed)),
        "ballsLeft": max(0, balls_left),
        "requiredRate": round(rrr, 2),
        "currentRate": round(crr, 2),
    })


if __name__ == "__main__":
    app.run(port=5000, debug=True)