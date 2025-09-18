import { useState } from "react";

const withLoading = (Component) => {
  const ComponentContainer = (props) => {
    const { isLoading } = props;
    return <>{isLoading ? <div>Loading</div> : <Component isLoading={isLoading} />}</>;
  };

  return ComponentContainer;
};

export default withLoading;
