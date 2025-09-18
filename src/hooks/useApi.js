import { useEffect, useState } from "react";

const useApi = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [renderState, setRenderState] = useState(0);

  useEffect(() => {
    const fetchUrl = async () => {
      setLoading(true);
      try {
        const res = await fetch(url, {
          method: "GET",
        });
        if (!res.ok || res.status < 200 || res.status >= 300) throw new Error(`HTTPS code: ${res.status}`);
        const dataResult = await res.json();
        setData(dataResult);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError(true);
      }
    };

    fetchUrl();
  }, [url, renderState]);

  const refresh = () => {
    setRenderState((prev) => prev + 1);
  };

  return { data, loading, error, refresh };
};

export default useApi;
