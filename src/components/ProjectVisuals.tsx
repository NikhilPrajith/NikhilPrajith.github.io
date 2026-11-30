import type { Project } from "@/data/projects";

export function ProjectArt({ kind }: { kind: Project["art"] }) {
  if (kind === "board")
    return (
      <div
        className="art art-board"
        aria-label="Illustration of an OpenBoard canvas"
        role="img"
      >
        <div className="board-dots" />
        <div className="board-toolbar">
          <span className="tool-logo">ob.</span>
          <span>Canvas</span>
          <span>◫</span>
          <span>✦</span>
          <span>◌</span>
        </div>
        <div className="board-note">
          <small>IDEA 01</small>
          <strong>
            Make space
            <br />
            for the good stuff.
          </strong>
          <i>✳</i>
        </div>
        <div className="board-tasks">
          <span>TODAY / 03</span>
          <b>Build something good</b>
          <p>
            <em>✓</em> Find the idea
          </p>
          <p>
            <em>✓</em> Sketch it out
          </p>
          <p>
            <em>○</em> Make it real
          </p>
        </div>
        <div className="board-circle">↗</div>
      </div>
    );
  if (kind === "book")
    return (
      <div
        className="art art-book"
        aria-label="Illustration of a CollabBook writing interface"
        role="img"
      >
        <div className="book-spine">C / B</div>
        <div className="book-sheet">
          <span className="book-meta">
            COLLABBOOK &nbsp; / &nbsp; A SPACE FOR STORIES
          </span>
          <div className="book-flower">✺</div>
          <h3>
            Every story
            <br />
            <i>starts somewhere.</i>
          </h3>
          <p>Begin with a thought. Follow it somewhere unexpected.</p>
          <span className="book-cta">Start writing &nbsp; ↗</span>
        </div>
        <div className="book-shadow" />
      </div>
    );
  if (kind === "field")
    return (
      <div
        className="art art-field"
        aria-label="Illustration of the fieldFrenzy soccer game"
        role="img"
      >
        <div className="scorebar">
          <span>FIELD FRENZY</span>
          <strong>
            02 <i>:</i> 01
          </strong>
          <span>
            LIVE MATCH <b>●</b>
          </span>
        </div>
        <div className="pitch">
          <div className="midline" />
          <div className="midcircle" />
          <div className="goal goal-left" />
          <div className="goal goal-right" />
          <span className="player player-a">●</span>
          <span className="player player-b">●</span>
          <span className="player player-c">●</span>
          <span className="player player-d">●</span>
          <span className="ball">⚽</span>
        </div>
        <div className="field-caption">GOOD GAME. BETTER TOGETHER.</div>
      </div>
    );
  if (kind === "films")
    return (
      <div
        className="art art-films"
        aria-label="Illustration of a film discovery interface"
        role="img"
      >
        <div className="film-top">
          <span>◉ &nbsp; FILMS</span>
          <span>Discover &nbsp;&nbsp; Watchlist &nbsp;&nbsp; Search</span>
        </div>
        <div className="film-feature">
          <span>NOW SHOWING / 01</span>
          <strong>
            The next thing
            <br />
            you&apos;ll love.
          </strong>
          <span className="film-play">▶ &nbsp; Explore films</span>
        </div>
        <div className="film-cards">
          <div />
          <div />
          <div />
        </div>
        <div className="film-orb" />
      </div>
    );
  return (
    <div
      className="art art-card"
      aria-label="Illustration of the CardShare app concept"
      role="img"
    >
      <div className="phone">
        <div className="phone-notch" />
        <span className="phone-label">MY CARD</span>
        <div className="avatar">NP</div>
        <strong>Nikhil Prajith</strong>
        <small>Software Engineer</small>
        <div className="qr">
          <span>▦</span>
        </div>
        <p>Scan to connect</p>
      </div>
      <div className="card-float">
        hello, nice to meet you <span>✳</span>
      </div>
    </div>
  );
}

export function FeaturedVisual({ active }: { active: number }) {
  const labels = ["OPENBOARD", "COLLABBOOK", "FIELDFRENZY"];
  return (
    <div
      className={`hero-visual hero-visual-${active}`}
      aria-label={`Featured visual for ${labels[active]}`}
      role="img"
    >
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-window">
        <div className="window-top">
          <span>
            <i />
            <i />
            <i />
          </span>
          <b>{labels[active].toLowerCase()}</b>
          <span>↗</span>
        </div>
        {active === 0 ? (
          <div className="hero-window-board">
            <div className="hw-sticky">
              a little
              <br />
              room to think <span>✳</span>
            </div>
            <div className="hw-list">
              <small>THIS WEEK</small>
              <p>✓ &nbsp; Find inspiration</p>
              <p>○ &nbsp; Build the idea</p>
              <p>○ &nbsp; Share it</p>
            </div>
            <div className="hw-dot">✦</div>
          </div>
        ) : active === 1 ? (
          <div className="hero-window-book">
            <span>YOUR NEXT CHAPTER</span>
            <h3>
              Make room
              <br />
              for stories.
            </h3>
            <p>Write something wonderful.</p>
          </div>
        ) : (
          <div className="hero-window-game">
            <div className="hero-game-field">
              <span>●</span>
              <span>⚽</span>
              <span>●</span>
            </div>
            <b>02 : 01</b>
          </div>
        )}
      </div>
      <div className="hero-sticker sticker-one">
        made with
        <br />
        <strong>curiosity</strong> ✳
      </div>
      <div className="hero-sticker sticker-two">
        ideas → pixels → something real
      </div>
      <div className="hero-asterisk">✳</div>
    </div>
  );
}
