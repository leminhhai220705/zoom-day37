import { Outlet } from "react-router";
import Header from "./DefaultLayoutCpn/Header/Header";
import Sidebar from "./DefaultLayoutCpn/Sidebar/Sidebar";
import AvtContext from "../../contexts/AvtContext";

const DefaultLayout = () => {
  return (
    <div>
      <Header />
      <div className="flex min-h-[700px] py-8">
        <Sidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DefaultLayout;
