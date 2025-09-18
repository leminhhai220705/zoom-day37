import { useCallback, useRef, useState } from "react";
import CustomInput from "../../components/CustomInput/CustomInput";

const FocusDemo = () => {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const counterRef = useRef(0);
  const btn1Ref = useRef(null);
  const btn2Ref = useRef(null);

  counterRef.current += 1;
  console.log(counterRef.current);

  return (
    <div>
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-2.5">
          <CustomInput
            ref={btn1Ref}
            label="Input 1"
            placeholder="Enter sth in Input 1"
            value={value1}
            onChange={(e) => {
              setValue1(e.target.value);
            }}
          />

          <button
            className="max-w-[100px]"
            onClick={() => {
              btn1Ref.current.focus();
            }}
          >
            Focus 1
          </button>
        </div>
        <div className="flex flex-col gap-2.5">
          <CustomInput
            ref={btn2Ref}
            label="Input 2"
            placeholder="Enter sth in Input 2"
            value={value2}
            onChange={(e) => {
              setValue2(e.target.value);
            }}
          />
          <button
            className="max-w-[100px]"
            onClick={() => {
              btn2Ref.current.focus();
            }}
          >
            Focus 2
          </button>
        </div>
      </div>

      <button
        className="mt-5"
        onClick={() => {
          [btn1Ref, btn2Ref].forEach((btns) => btns.current.blur());
          setValue1("");
          setValue2("");
        }}
      >
        Clear both
      </button>
      <button onClick={() => console.log(value1)}>Get value 1</button>
      <button onClick={() => console.log(value2)}>Get value 2</button>
    </div>
  );
};

export default FocusDemo;
