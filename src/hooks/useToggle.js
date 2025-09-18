import { useState } from "react";

const useToggle = (bool) => {
  const [value, setValue] = useState(null);
  const [state, setState] = useState(bool);

  const toggle = () => {
    setState(!state);
  };

  return [state, toggle, setValue];
};

export default useToggle;
