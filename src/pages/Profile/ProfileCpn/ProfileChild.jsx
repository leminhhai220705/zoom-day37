import { useContext, useEffect } from "react";

import AvtContext from "../../../contexts/AvtContext";

const ProfileChild = () => {
  const { urlAvt, setUrlAvt } = useContext(AvtContext);
  useEffect(() => {
    return () => {
      URL.revokeObjectURL(urlAvt);
    };
  }, [urlAvt]);
  return (
    <div>
      <h2>Choose your avatar here</h2>
      <figure className="bg-amber-700 max-w-[200px] min-h-[200px] h-[200px] relative">
        <label className="w-full h-full absolute inset-0 cursor-pointer" htmlFor="img-choosing"></label>
        <img className="w-full h-full object-cover object-center" src={urlAvt} alt="" />
      </figure>
      <input
        id="img-choosing"
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const image = e.target.files[0];
          const previewUrl = URL.createObjectURL(image);
          setUrlAvt(previewUrl);
        }}
      />
    </div>
  );
};

export default ProfileChild;
