import AvtContext from "../../contexts/AvtContext";
import ProfileChild from "./ProfileCpn/ProfileChild";
import defaultAvt from "../../assets/imgs/default-avatar.webp";
import AvtHook from "./AvtHook/AvtHook.js";
import { useState } from "react";

const Profile = () => {
  const [urlAvt, setUrlAvt] = useState(defaultAvt);
  return (
    <AvtContext.Provider value={{ urlAvt, setUrlAvt }}>
      <ProfileChild />
    </AvtContext.Provider>
  );
};

export default Profile;
