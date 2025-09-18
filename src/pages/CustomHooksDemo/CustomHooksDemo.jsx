import { Outlet } from "react-router";
import RefreshPost from "./components/RefreshPost";
import CustomHooksDemoNav from "./components/navigation/CustomHooksDemoNav";
import useToggle from "../../hooks/useToggle";
import { useEffect, useRef } from "react";

const CustomHooksDemo = () => {
  const [state, toggle, setValue] = useToggle(false);

  return (
    <div className={`${state ? "dark" : ""} dark:bg-[#1E1E1E] h-[100%]`}>
      <button
        onClick={() => {
          toggle();
        }}
      >
        Night
      </button>
      <div className="dark:text-white">{<CustomHooksDemoNav />}</div>
      <div className="dark:text-white">{<Outlet />}</div>
    </div>
  );
};

export default CustomHooksDemo;
