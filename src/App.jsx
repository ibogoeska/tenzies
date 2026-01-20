import { useEffect, useRef, useState } from "react";
import Die from "./components/Die";
import Confetti from "react-confetti";
import useWindowSize from "./hooks/useWindowSize";
import useDice from "./hooks/useDice";
import useTimer from "./hooks/useTimer";
import useBestScore from "./hooks/useBestScore";

function App() {
  const buttonRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showPausedNotice, setShowPausedNotice] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const { width, height } = useWindowSize();
  const { dice, rollCount, gameWon, rollDice, holdDie, resetDice } = useDice({
    hasStarted,
  });
  const isRunning = hasStarted && !gameWon && !isPaused;
  const { time, resetTimer } = useTimer({ isRunning });
  const { bestTime, bestRoll } = useBestScore({
    gameWon,
    time,
    rollCount,
  });

  //visibility effect (inactive tab)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsPaused(true);
      } else {
        setIsPaused(false);
        setShowPausedNotice(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  //improving UX with showing small notice that the game was paused during tab inactive
  useEffect(() => {
    if (!showPausedNotice) return;

    const timeoutId = setTimeout(() => {
      setShowPausedNotice(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [showPausedNotice]);

  //add keyboard shortcuts on loading the game
  useEffect(() => {
    const handleKey = (e) => {
      if (isPaused) return;

      if (e.code === "Space" && !gameWon) {
        e.preventDefault();

        if (!hasStarted) {
          setHasStarted(true);
          rollDice();
        } else if (!gameWon) {
          rollDice();
        }
      }

      if (e.code === "Enter" && gameWon) {
        resetDice();
        resetTimer();
        setHasStarted(false);
      }
    };
    document.addEventListener("keydown", handleKey);

    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

    return () => document.removeEventListener("keydown", handleKey);
  }, [hasStarted, isPaused, gameWon, rollDice, resetDice, resetTimer]);

  const handleRollBtnClick = () => {
    if (!hasStarted) {
      setHasStarted(true);
      rollDice();
      return;
    }

    if (!gameWon) {
      rollDice();
    } else {
      resetDice();
      resetTimer();
      setHasStarted(false);
    }
  };

  const diceElements = dice.map((die) => (
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      hold={() => holdDie(die.id)}
      disabled={!hasStarted || gameWon}
    ></Die>
  ));

  return (
    <main>
      {gameWon && <Confetti width={width} height={height} />}
      <div className="game-container">
        <h1 className="title">Tenzies</h1>
        <p className="instructions">
          Roll until all the dice are the same. Click each die to freeze it at
          its current value between rolls.
        </p>
        <div className="dice-container">{diceElements}</div>
        <button
          className="roll-btn"
          onClick={handleRollBtnClick}
          ref={buttonRef}
        >
          {gameWon ? "New Game" : hasStarted ? "Roll" : "Start"}
        </button>
        {!hasStarted && <p>Click Start to begin the game!</p>}
        <div className="timer">Time: {time}s </div>
        {showPausedNotice && !gameWon && (
          <p className="paused-message">
            ⏸ Game paused because the tab was inactive
          </p>
        )}
        {gameWon && (
          <div className="results">
            <p className="roll-counter">
              You needed {rollCount} rolls to win the game!
            </p>
            <div className="best-score">
              Best Score
              <table className="best-score-table">
                <thead>
                  <tr>
                    <th>Best time</th>
                    <th>Best roll</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{bestTime}s</td>
                    <td>{bestRoll} rolls</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
