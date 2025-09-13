import { useCallback, useEffect, useRef, useState } from "react";

const MyCourses = () => {
  const dropDownRef = useRef(null);
  const [dropDown, setDropDown] = useState(false);
  const interactBlurDropDown = useCallback((e) => {
    if (e.target.closest("#dropdown-container")) return;

    setDropDown(false);
  }, []);
  useEffect(() => {
    document.addEventListener("click", interactBlurDropDown);

    return () => {
      removeEventListener("click", interactBlurDropDown);
    };
  }, [interactBlurDropDown]);

  const openDropDown = (e) => {
    e.stopPropagation();
    setDropDown(true);
  };

  const closeDropDown = (e) => {
    e.stopPropagation();
    setDropDown(false);
  };

  return (
    <>
      <div className="py-1 px-1.5 select-none cursor-pointer" onClick={dropDown ? closeDropDown : openDropDown}>
        Khoá học của tôi
      </div>
      <div
        id="dropdown-container"
        ref={dropDownRef}
        className={`fixed bg-red-400 min-w-[350px] min-h-[100px] right-[141px] top-0 rounded-md px-3 py-3 transition-all duration-300 ${
          dropDown ? "translate-y-[60px] opacity-100 visible" : `translate-y-[0] opacity-0 invisible`
        } `}
      >
        DropDown
      </div>
    </>
  );
};

export default MyCourses;
