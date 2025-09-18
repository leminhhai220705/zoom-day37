import { NavLink } from "react-router";
import HomeElement from "./NavCpn/HomeElement";
import ModalDemoElement from "./NavCpn/ModalDemoElement";
import ProfileElement from "./NavCpn/ProfileElement";
import ScrollDemoElement from "./NavCpn/ScrollDemoElement";
import PerformanceDemoElement from "./NavCpn/PerformanceDemoElement";
import FocusDemoElement from "./NavCpn/FocusDemoElement";
import HocDemoElement from "./NavCpn/HocDemoElement";
import DataFetcherDemoElement from "./NavCpn/DataFetcherDemoElement";
import CustomHooksDemoElement from "./NavCpn/CustomHooksDemoElement";

const Navigation = () => {
  const paths = [
    {
      path: "/",
      element: <HomeElement />,
    },
    {
      path: "/profile",
      element: <ProfileElement />,
    },
    {
      path: "/modal-demo",
      element: <ModalDemoElement />,
    },
    {
      path: "/scroll-demo",
      element: <ScrollDemoElement />,
    },

    {
      path: "/performance-demo",
      element: <PerformanceDemoElement />,
    },

    {
      path: "/focus-demo",
      element: <FocusDemoElement />,
    },

    {
      path: "/hoc-demo",
      element: <HocDemoElement />,
    },

    {
      path: "/data-fetcher-demo",
      element: <DataFetcherDemoElement />,
    },

    {
      path: "/custom-hooks-demo",
      element: <CustomHooksDemoElement />,
    },
  ];

  return (
    <nav>
      <ul className="flex flex-col gap-5 justify-center">
        {paths.map((pt, index) => (
          <li key={index} className="flex justify-center">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive ? "bg-[#e8ebed]" : ""
                } flex items-center justify-center min-w-[90px] min-h-[90px] rounded-[16px]`
              }
              to={pt.path}
            >
              <section className="flex flex-col justify-center items-center gap-1 text-sm">{pt.element}</section>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
