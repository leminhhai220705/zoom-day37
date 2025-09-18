import { Outlet } from "react-router";
import Header from "./DefaultLayoutCpn/Header/Header";
import Sidebar from "./DefaultLayoutCpn/Sidebar/Sidebar";
import AvtContext from "../../contexts/AvtContext";
import { useRef, useState } from "react";
import GoToTop from "../../components/GoToTop/GoToTop";

const DefaultLayout = () => {
  const mainElement = useRef(null);
  const main = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const onScrollTop = () => {
    main.current.scrollTo({
      behavior: "smooth",
      top: 0,
    });
  };
  return (
    <div>
      <Header />
      <div className="flex h-[700px] py-8">
        <Sidebar />
        <main
          onScroll={() => {
            setScrollTop(main.current.scrollTop);
          }}
          ref={main}
          className="flex-1 overflow-y-auto"
        >
          <Outlet />
        </main>
      </div>
      <GoToTop ref={mainElement} onScrollTop={onScrollTop} />
      <button
        onClick={() => {
          mainElement.current.scrollToTop();
        }}
        className={`text-[12px] cursor-pointer fixed bottom-6 right-8 z-[999] min-w-[38px] min-h-[38px] rounded-[50%] bg-green-500 transition-all duration-200 ${
          scrollTop < 300 ? "opacity-0 invisible pointer-events-none" : "opacity-100 visible pointer-events-auto"
        }`}
      >
        Top
      </button>
    </div>
  );
};

export default DefaultLayout;
