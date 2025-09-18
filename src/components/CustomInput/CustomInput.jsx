import { forwardRef, useImperativeHandle, useRef } from "react";

const CustomInput = forwardRef((props, ref) => {
  const { label, placeholder, value, onChange } = props;
  const inputRef = useRef(null);
  useImperativeHandle(
    ref,
    () => {
      return {
        focus() {
          inputRef.current.focus();
        },
        blur() {
          inputRef.current.blur();
        },
        getValue() {
          const value = inputRef.current.value;
          console.log(value);
        },
      };
    },
    [],
  );
  return (
    <div>
      {label ? <label htmlFor="">{label}</label> : ""}:{" "}
      <input
        className="bg-[#ccc] px-4 py-2 rounded-md"
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={(e) => {
          e.target.classList.add("outline-2", "outline-amber-800");
        }}
        onBlur={(e) => {
          e.target.classList.remove("outline-2", "outline-amber-800");
        }}
      />
    </div>
  );
});

export default CustomInput;
