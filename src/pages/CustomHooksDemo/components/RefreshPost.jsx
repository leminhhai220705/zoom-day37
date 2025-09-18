import { useState } from "react";
import useApi from "../../../hooks/useApi";
import useToggle from "../../../hooks/useToggle";

const RefreshUser = () => {
  const { data, loading, error, refresh } = useApi("https://jsonplaceholder.typicode.com/posts");
  const [state, toggle, setValue] = useToggle(true);

  return (
    <>
      <button onClick={refresh}>Refresh</button>
      <button onClick={toggle}>{state ? "Hide" : "Show"} Content</button>
      <div>
        {state &&
          (loading ? (
            "loading"
          ) : (
            <ul>
              {data?.map((dt) => (
                <li key={dt.id}>
                  {dt.id}. {dt.title}
                </li>
              ))}
            </ul>
          ))}
      </div>
    </>
  );
};

export default RefreshUser;
