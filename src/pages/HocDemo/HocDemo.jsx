import { useState } from "react";
import ProductList from "../../components/ProductList/ProductList";
import UserProfile from "../../components/UserProfile/UserProfile";

const HocDemo = () => {
  const [userLoading, setUserLoading] = useState(false);
  const [productLoading, setProductLoading] = useState(false);
  return (
    <div>
      <div className="min-h-[300px]">
        <UserProfile isLoading={userLoading} />
        <ProductList isLoading={productLoading} />
      </div>
      <button
        onClick={() => {
          setProductLoading(!productLoading);
          setUserLoading(!userLoading);
        }}
      >
        Toggle
      </button>
    </div>
  );
};

export default HocDemo;
