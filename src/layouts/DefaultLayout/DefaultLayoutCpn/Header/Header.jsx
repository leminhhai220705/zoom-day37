import f8Logo from "../../../../assets/imgs/f8-logo.png";

import defaultAvt from "../../../../assets/imgs/default-avatar.webp";

// Font Awesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);

import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import MyCourses from "../MyCourses/MyCourses";

const Header = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [fakeData, setFakeData] = useState(null);

  useEffect(() => {
    const getData = setTimeout(() => {
      setFakeData(
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet consequuntur architecto perspiciatis harum in ab maxime distinctio quibusdam autem eius accusantium, vel doloribus doloremque iusto excepturi rerum, cum nihil itaque officia sunt alias illum sed. Assumenda distinctio perferendis, officiis rem magnam exercitationem, modi ad error consequatur neque saepe incidunt reiciendis.",
      );
    }, 1000);

    return () => {
      clearTimeout(getData);
    };
  }, [inputValue]);

  return (
    <header className="min-h-[65px] px-[28px] py-[18px] border-b-[1px] border-[#e8e8e8]">
      <div className="flex justify-between items-center">
        <div className="flex gap-5 items-center cursor-pointer" onClick={() => navigate("/")}>
          <img className="w-[38px] h-[38px] rounded-lg" src={f8Logo} alt="f8-logo" />
          <span className="text-sm font-bold" lang="vi">
            Học lập trình để đi làm
          </span>
        </div>

        <form className="relative z-20" action="">
          <div
            className={`border-2 rounded-[999px] flex items-center cursor-pointer overflow-hidden transition-all transition-normal duration-0.1 
              ${active ? "border-black" : "border-[#dddddd]"}`}
          >
            <span className={`flex items-center justify-center px-3 py-1.5`}>
              <FontAwesomeIcon icon="fa-solid fa-magnifying-glass" />
            </span>
            <input
              className="py-1.5 text-sm min-w-[335px] outline-none placeholder:text-[#777777]"
              type="text"
              placeholder="Find courses, documents, ..."
              onFocus={() => {
                setActive(true);
              }}
              onBlur={() => {
                setActive(false);
              }}
              onChange={(e) => {
                setFakeData("");
                setInputValue(e.target.value);
              }}
            />
            <span
              className={`px-3 py-1.5 cursor-pointer flex items-center justify-center ${
                !inputValue ? "opacity-100 invisible" : ""
              }`}
            >
              <FontAwesomeIcon className="text-[12px]" icon="fa-solid fa-xmark" />
            </span>
          </div>
          <div
            className={`w-[395px] max-w-full min-h-[36px] absolute left-[50%] top-0 translate-x-[-50%] 
              shadow-[0px_0px_12px_4px_rgba(0,0,0,0.10)] p-3 rounded-lg bg-white z-10 transition-all duration-200 
              ${!inputValue ? "translate-y-[-50px] opacity-0 invisible" : "translate-y-[50px] opacity-100"}`}
          >
            {!fakeData ? "loading" : fakeData}
          </div>
        </form>

        <div className="flex items-center gap-6">
          <div className="text-[15px]" lang="vi">
            {<MyCourses />}
          </div>
          <div className="cursor-pointer">
            <FontAwesomeIcon className="text-[#707070] text-[19px]" icon="fa-solid fa-bell" />
          </div>
          <figure className="w-[35px] h-[35px] rounded-[50%] overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" src={defaultAvt} alt="avatar" />
          </figure>
        </div>
      </div>
    </header>
  );
};

export default Header;
