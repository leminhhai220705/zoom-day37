import { BrowserRouter, HashRouter, Routes, Route } from "react-router";
import DefaultLayout from "../layouts/DefaultLayout/DefaultLayout";
import Home from "../pages/Home/Home";
import Profile from "../pages/Profile/Profile";
import ModalDemo from "../pages/ModalDemo/ModalDemo";
import ScrollDemo from "../pages/ScrollDemo/ScrollDemo";

const AppRoutes = () => {
  return (
    <>
      <HashRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />
            <Route path="modal-demo" element={<ModalDemo />} />
            <Route path="scroll-demo" element={<ScrollDemo />} />
          </Route>
        </Routes>
      </HashRouter>
    </>
  );
};

export default AppRoutes;
