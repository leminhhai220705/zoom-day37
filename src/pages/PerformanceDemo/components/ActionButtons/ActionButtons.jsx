import { memo } from "react";

const ActionButtons = memo((props) => {
  const { onIncrement, onReset } = props;
  return (
    <div className="flex gap-3">
      <button onClick={onIncrement}>Increment</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
});

export default ActionButtons;
