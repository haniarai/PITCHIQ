"""
PitchIQ - dataset builder
Cricsheet ki T20 JSON files se 2 CSV files banata hai:

  1) score_snapshots.csv  -> pehli innings, har over ke end par halat + final score
                             (Task A: score prediction, Linear Regression)
  2) chase_snapshots.csv  -> doosri innings (chase), har over ke end par halat + jeet/haar
                             (Task B: win prediction, Logistic Regression / Neural Network)

Use:
    python build_dataset.py  data/t20s_json  data
    (pehla argument = JSON files ka folder, doosra = CSV kahan save hon)
"""
import csv
import json
import sys
from pathlib import Path


def legal_ball(delivery):
    extras = delivery.get("extras", {})
    return not ("wides" in extras or "noballs" in extras)


def walk_innings(innings):
    """Har legal ball ke baad (runs, wickets) ki list wapas deta hai. Index = legal balls."""
    runs, wickets = 0, 0
    cum_runs = [0]
    cum_wkts = [0]
    for over in innings.get("overs", []):
        for d in over["deliveries"]:
            runs += d["runs"]["total"]
            wickets += len(d.get("wickets", []))
            if legal_ball(d):
                cum_runs.append(runs)
                cum_wkts.append(wickets)
            else:
                # wide/no-ball: runs pichli legal ball ke saath jod do
                cum_runs[-1] = runs
                cum_wkts[-1] = wickets
    return cum_runs, cum_wkts


def process_match(path, score_rows, chase_rows):
    m = json.loads(path.read_text(encoding="utf-8"))
    info = m["info"]
    outcome = info.get("outcome", {})
    winner = outcome.get("winner")
    innings = m.get("innings", [])

    if winner is None or len(innings) != 2:
        return  # no result / tie / super over wale matches chhor do
    if any(i.get("super_over") for i in innings):
        return

    match_id = path.stem
    date = info.get("dates", ["?"])[0]
    gender = info.get("gender", "?")

    # ---------- Pehli innings ----------
    inn1 = innings[0]
    runs1, wkts1 = walk_innings(inn1)
    balls1 = len(runs1) - 1
    final1 = runs1[-1]
    complete1 = balls1 >= 114 or wkts1[-1] == 10  # barish se kata hua match nahi
    if complete1:
        for b in range(30, 115, 6):  # over 5 se 19 ke end par
            if b > balls1:
                break
            score_rows.append({
                "match_id": match_id, "date": date, "gender": gender,
                "batting_team": inn1["team"],
                "runs": runs1[b],
                "overs": b // 6,
                "wickets": wkts1[b],
                "last5": runs1[b] - runs1[max(0, b - 30)],
                "final_score": final1,
            })

    # ---------- Doosri innings (chase) ----------
    inn2 = innings[1]
    target = inn2.get("target", {})
    if target.get("overs") not in (20, 20.0) or "runs" not in target:
        return  # DLS / kam overs wale matches chhor do
    target_runs = target["runs"]
    runs2, wkts2 = walk_innings(inn2)
    balls2 = len(runs2) - 1
    won = 1 if winner == inn2["team"] else 0
    for b in range(6, 120, 6):  # har over ke end par
        if b > balls2:
            break
        runs_needed = target_runs - runs2[b]
        if runs_needed <= 0:
            break
        balls_left = 120 - b
        overs_done = b / 6
        chase_rows.append({
            "match_id": match_id, "date": date, "gender": gender,
            "batting_team": inn2["team"],
            "target": target_runs,
            "runs": runs2[b],
            "overs": b // 6,
            "wickets": wkts2[b],
            "last5": runs2[b] - runs2[max(0, b - 30)],
            "runs_needed": runs_needed,
            "balls_left": balls_left,
            "crr": round(runs2[b] / overs_done, 2),
            "rrr": round(runs_needed / (balls_left / 6), 2),
            "won": won,
        })


def write_csv(path, rows):
    if not rows:
        print(f"WARNING: {path} ke liye koi row nahi bani")
        return
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    print(f"Saved {path}  ({len(rows)} rows)")


def main():
    src = Path(sys.argv[1])
    out = Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    score_rows, chase_rows = [], []
    files = sorted(src.glob("*.json"))
    print(f"{len(files)} JSON files mili")
    for p in files:
        try:
            process_match(p, score_rows, chase_rows)
        except (KeyError, ValueError, IndexError) as e:
            print("skip", p.name, e)
    write_csv(out / "score_snapshots.csv", score_rows)
    write_csv(out / "chase_snapshots.csv", chase_rows)


if __name__ == "__main__":
    main()
