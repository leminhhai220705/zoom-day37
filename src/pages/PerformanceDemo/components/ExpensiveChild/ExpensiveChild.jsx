import { memo, useMemo } from "react";

const ExpensiveChild = memo((props) => {
  const { items } = props;

  // Tính toán nặng: tìm item có tên dài nhất
  const expensiveCalculation = useMemo(() => {
    if (!items) return;
    console.log("Calculating longest name...");
    let longest = "";
    items.forEach((item) => {
      // Thêm delay giả lập tính toán nặng
      for (let i = 0; i < 100000; i++) {}
      if (item.name.length > longest.length) {
        longest = item.name;
      }
    });
    return longest;
  }, [items]);

  return (
    <>
      {items ? (
        <div>
          <ul>
            {items.map((item) => (
              <li key={item.id} className="">
                <span>{item.name}</span> - <span>{item.price}</span>
              </li>
            ))}
          </ul>
          <div>Length: {items.length}</div>
          <div>Longest Item: {expensiveCalculation}</div>
        </div>
      ) : (
        <div>Empty</div>
      )}
    </>
  );
});

export default ExpensiveChild;
