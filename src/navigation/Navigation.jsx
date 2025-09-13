import { NavLink } from "react-router";
import HomeElement from "./NavCpn/HomeElement";
import ModalDemoElement from "./NavCpn/ModalDemoElement";
import ProfileElement from "./NavCpn/ProfileElement";
import ScrollDemoElement from "./NavCpn/ScrollDemoElement";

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
              <div className="flex flex-col justify-center items-center gap-1 text-sm">{pt.element}</div>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
