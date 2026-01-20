import { useState } from "react";
import { useMemo } from "react";

const useDice = ({ hasStarted }) => {
  const generateAllNewDice = () => {
    return Array.from({ length: 10 }, () => ({
      value: Math.floor(Math.random() * 6) + 1,
      isHeld: false,
      id: crypto.randomUUID(),
    }));
  };
  const [dice, setDice] = useState(() => generateAllNewDice());
  const [rollCount, setRollCount] = useState(0);

  //useMemo to avoid recalculating on every render
  const gameWon = useMemo(() => {
    return dice.every((die) => die.isHeld && die.value === dice[0].value);
  }, [dice]);

  const rollDice = () => {
    if (!hasStarted || gameWon) return;

    setDice((oldDice) =>
      oldDice.map((die) =>
        die.isHeld ? die : { ...die, value: Math.floor(Math.random() * 6) + 1 },
      ),
    );
    setRollCount((prev) => prev + 1);
  };

  const holdDie = (id) => {
    if (!hasStarted || gameWon) return;

    setDice((prevDice) => {
      return prevDice.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      });
    });
  };

  const resetDice = () => {
    setDice(generateAllNewDice());
    setRollCount(0);
  };

  return { dice, rollDice, holdDie, gameWon, resetDice, rollCount };
};

export default useDice;
