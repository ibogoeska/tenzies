import { useEffect, useState } from "react";

const useTimer = ({ isRunning }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const resetTimer = () => {
    setTime(0);
  };
  return { time, resetTimer };
};

export default useTimer;
