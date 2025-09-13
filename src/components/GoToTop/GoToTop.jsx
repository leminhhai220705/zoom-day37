import { useCallback, useEffect, useState } from "react";

const GoToTop = () => {
  const [scrollY, setScrollY] = useState(0);

  const handleScrollYHeight = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScrollYHeight);

    return () => {
      window.removeEventListener("scroll", handleScrollYHeight);
    };
  }, [handleScrollYHeight]);

  return (
    <>
      <button
        onClick={() => {
          window.scrollTo({
            behavior: "smooth",
            top: 0,
          });
        }}
        className={`text-[12px] cursor-pointer fixed bottom-6 right-8 z-[999] min-w-[38px] min-h-[38px] rounded-[50%] bg-green-500 transition-all duration-200 ${
          scrollY < 300 ? "opacity-0 invisible pointer-events-none" : "opacity-100 visible pointer-events-auto"
        }`}
      >
        Top
      </button>
    </>
  );
};

export default GoToTop;
