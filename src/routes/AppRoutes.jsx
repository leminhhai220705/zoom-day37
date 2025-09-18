import { BrowserRouter, HashRouter, Routes, Route } from "react-router";
import DefaultLayout from "../layouts/DefaultLayout/DefaultLayout";
import Home from "../pages/Home/Home";
import Profile from "../pages/Profile/Profile";
import ModalDemo from "../pages/ModalDemo/ModalDemo";
import ScrollDemo from "../pages/ScrollDemo/ScrollDemo";
import PerformanceDemo from "../pages/PerformanceDemo/PerformanceDemo";
import FocusDemo from "../pages/FocusDemo/FocusDemo";
import HocDemo from "../pages/HocDemo/HocDemo";
import DataFetcherDemo from "../pages/DataFetcherDemo/DataFetcherDemo";
import CustomHooksDemo from "../pages/CustomHooksDemo/CustomHooksDemo";
import RefreshPost from "../pages/CustomHooksDemo/components/RefreshPost";
import RefreshUser from "../pages/CustomHooksDemo/components/RefreshUser";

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
            <Route path="performance-demo" element={<PerformanceDemo />} />
            <Route path="focus-demo" element={<FocusDemo />} />
            <Route path="hoc-demo" element={<HocDemo />} />
            <Route path="data-fetcher-demo" element={<DataFetcherDemo />} />
            <Route path="custom-hooks-demo" element={<CustomHooksDemo />}>
              <Route path="refresh-post" element={<RefreshPost />} />
              <Route path="refresh-user" element={<RefreshUser />} />
            </Route>
          </Route>
        </Routes>
      </HashRouter>
    </>
  );
};

export default AppRoutes;
