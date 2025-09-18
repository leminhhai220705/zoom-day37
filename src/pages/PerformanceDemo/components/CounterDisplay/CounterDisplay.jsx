import { memo } from "react";

const CounterDisplay = memo((props) => {
  const { count } = props;

  return <span>{count}</span>;
});

export default CounterDisplay;
