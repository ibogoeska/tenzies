import DiceFace from "./DiceFace";

const Die = ({ value, isHeld, hold, disabled }) => {
  return (
    <button
      onClick={hold}
      disabled={disabled}
      style={{ backgroundColor: isHeld ? "#59e391" : "#fff" }}
      aria-pressed={isHeld}
      aria-label={`Die with value ${value}, ${isHeld ? "held" : "not held"}`}
      className={`die ${isHeld ? "held" : ""}`}
    >
      <DiceFace value={value} />
    </button>
  );
};

export default Die;
