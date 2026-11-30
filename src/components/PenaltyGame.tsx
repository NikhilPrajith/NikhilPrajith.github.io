"use client";

import { useState } from "react";
import styles from "./PenaltyGame.module.css";

const spots = ["left", "center", "right"] as const;
type Spot = (typeof spots)[number];

export default function PenaltyGame() {
  const [score, setScore] = useState({ goals: 0, shots: 0 });
  const [lastShot, setLastShot] = useState<{
    player: Spot;
    keeper: Spot;
    goal: boolean;
  } | null>(null);

  function takeShot(player: Spot) {
    const keeper = spots[Math.floor(Math.random() * spots.length)];
    const goal = player !== keeper;
    setLastShot({ player, keeper, goal });
    setScore((current) => ({
      goals: current.goals + (goal ? 1 : 0),
      shots: current.shots + 1,
    }));
  }

  function reset() {
    setScore({ goals: 0, shots: 0 });
    setLastShot(null);
  }

  const message = lastShot
    ? lastShot.goal
      ? `Goal! The keeper dove ${lastShot.keeper}.`
      : `Saved! The keeper guessed ${lastShot.keeper}.`
    : "Pick a spot to take your first shot.";

  return (
    <section className={styles.section} aria-labelledby="penalty-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>A LITTLE SIDE QUEST</span>
          <h2 id="penalty-title">
            Penalty <em>break.</em>
          </h2>
          <p>
            A playful tribute to fieldFrenzy. Pick a spot and see if you can
            beat the keeper.
          </p>
        </div>

        <div className={styles.game}>
          <div
            className={styles.scoreboard}
            aria-label={`Score: ${score.goals} goals from ${score.shots} shots`}
          >
            <span className={styles.scoreLabel}>YOUR SCORE</span>
            <span className={styles.score}>
              {score.goals}
              <small> / {score.shots}</small>
            </span>
          </div>

          <div
            className={styles.pitch}
            data-player={lastShot?.player ?? "none"}
            data-keeper={lastShot?.keeper ?? "none"}
            aria-hidden="true"
          >
            <div className={styles.goal}>
              <span className={styles.net} />
              <span className={styles.keeper}>
                <svg viewBox="0 0 80 92" fill="none" aria-hidden="true">
                  <ellipse
                    cx="40"
                    cy="86"
                    rx="25"
                    ry="4"
                    fill="#122117"
                    opacity=".28"
                  />
                  <path
                    d="M32 56 25 73 18 81M48 56l7 17 7 8"
                    stroke="#e6e1ca"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="m18 81-5 3m49-3 5 3"
                    stroke="#122117"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M25 31 12 43 7 38M55 31l13 12 5-5"
                    stroke="#c7f168"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 38 4 35m69 3 3-3"
                    stroke="#f9faf6"
                    strokeWidth="11"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27 28c7-4 19-4 26 0l5 29c-10 6-26 6-36 0l5-29Z"
                    fill="#c7f168"
                    stroke="#213025"
                    strokeWidth="2"
                  />
                  <path
                    d="M34 27c3 5 9 5 12 0"
                    stroke="#83ad36"
                    strokeWidth="2"
                  />
                  <text
                    x="40"
                    y="49"
                    fill="#213025"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fontFamily="Arial, sans-serif"
                  >
                    01
                  </text>
                  <circle
                    cx="40"
                    cy="16"
                    r="10"
                    fill="#d9a97e"
                    stroke="#213025"
                    strokeWidth="2"
                  />
                  <path
                    d="M30 15c0-9 5-13 11-13 7 0 11 5 10 13-4-4-9-5-15-3l-6 3Z"
                    fill="#213025"
                  />
                  <circle cx="36" cy="18" r="1" fill="#213025" />
                  <circle cx="44" cy="18" r="1" fill="#213025" />
                </svg>
              </span>
            </div>
            <span className={styles.ball}>●</span>
            <span className={styles.pitchLine} />
          </div>

          <div className={styles.controls}>
            <p className={styles.prompt}>Where will you shoot?</p>
            <div className={styles.shots}>
              {spots.map((spot) => (
                <button key={spot} type="button" onClick={() => takeShot(spot)}>
                  {spot[0].toUpperCase() + spot.slice(1)}
                </button>
              ))}
            </div>
            <p className={styles.feedback} role="status" aria-live="polite">
              {message}
            </p>
            <button
              className={styles.reset}
              type="button"
              onClick={reset}
              disabled={score.shots === 0}
            >
              Reset score
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
