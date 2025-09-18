import { useCallback, useState } from "react";
import CounterDisplay from "./components/CounterDisplay/CounterDisplay";
import ActionButtons from "./components/ActionButtons/ActionButtons";
import ExpensiveChild from "./components/ExpensiveChild/ExpensiveChild";

const PerformanceDemo = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [items, setItems] = useState(null);

  const listItems = [
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Smartphone", price: 800 },
    { id: 3, name: "Tablet", price: 500 },
    { id: 4, name: "Smartwatch", price: 300 },
    { id: 5, name: "Headphones", price: 120 },
    { id: 6, name: "Keyboard", price: 60 },
    { id: 7, name: "Mouse", price: 40 },
    { id: 8, name: "Monitor", price: 250 },
    { id: 9, name: "Printer", price: 200 },
    { id: 10, name: "External SSD", price: 180 },
  ];

  const onIncrement = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  const onReset = useCallback(() => {
    setCount(0);
  }, []);

  console.log(name);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-3.5 items-center">
        <button onClick={onIncrement}>Increment Count</button>
        <CounterDisplay count={count} />
      </div>

      <div className="flex gap-3.5 items-center">
        <button>Change Name</button>
        <ActionButtons onIncrement={onIncrement} onReset={onReset} />
      </div>

      <div className="flex gap-3.5 items-center">
        <button onClick={() => setItems(listItems)}>ExpensiveChild</button>
        <ExpensiveChild items={items} />
      </div>
    </div>
  );
};

export default PerformanceDemo;
