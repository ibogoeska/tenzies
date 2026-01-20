import { useEffect, useState } from "react";

const useBestScore = ({ gameWon, time, rollCount }) => {
  const [bestTime, setBestTime] = useState(() =>
    JSON.parse(localStorage.getItem("bestTime")),
  );
  const [bestRoll, setBestRoll] = useState(() =>
    JSON.parse(localStorage.getItem("bestRoll")),
  );

  useEffect(() => {
    if (gameWon) {
      setBestTime((prevTime) => {
        if (prevTime === null || prevTime === 0) return time;
        return time < prevTime ? time : prevTime;
      });
      setBestRoll((prevRoll) => {
        if (prevRoll === null || prevRoll === 0) return rollCount;
        return rollCount < prevRoll ? rollCount : prevRoll;
      });
    }
  }, [gameWon, time, rollCount]);

  useEffect(() => {
    if (bestTime !== null) {
      localStorage.setItem("bestTime", JSON.stringify(bestTime));
    }
  }, [bestTime]);

  useEffect(() => {
    if (bestRoll !== null) {
      localStorage.setItem("bestRoll", JSON.stringify(bestRoll));
    }
  }, [bestRoll]);
  return { bestTime, bestRoll };
};

export default useBestScore;
