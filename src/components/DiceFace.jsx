const DiceFace = ({ value }) => {
  const pipMap = {
    1: [[2, 2]],
    2: [
      [1, 1],
      [3, 3],
    ],
    3: [
      [1, 1],
      [2, 2],
      [3, 3],
    ],
    4: [
      [1, 1],
      [1, 3],
      [3, 1],
      [3, 3],
    ],
    5: [
      [1, 1],
      [1, 3],
      [2, 2],
      [3, 1],
      [3, 3],
    ],
    6: [
      [1, 1],
      [1, 2],
      [1, 3],
      [3, 1],
      [3, 2],
      [3, 3],
    ],
  };

  const pips = pipMap[value];
  return (
    <svg viewBox="0 0 100 100" width="60" height="60">
      {pips.map(([x, y], index) => (
        <circle key={index} cx={x * 25} cy={y * 25} r="11" fill="#333" />
      ))}
    </svg>
  );
};

export default DiceFace;
