import { NavLink } from "react-router";

const CustomHooksDemoNav = () => {
  return (
    <ul className="flex justify-around">
      <li>
        <NavLink
          to="/custom-hooks-demo/refresh-post"
          className={({ isActive }) => `${isActive ? "bg-[#bababa]" : ""} rounded-[999px] block p-4`}
        >
          Refresh Post
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/custom-hooks-demo/refresh-user"
          className={({ isActive }) => `${isActive ? "bg-[#bababa]" : ""} rounded-[999px] block p-4`}
        >
          Refresh User
        </NavLink>
      </li>
    </ul>
  );
};

export default CustomHooksDemoNav;
