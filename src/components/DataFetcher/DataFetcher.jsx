import { useEffect, useState } from "react";

const DataFetcher = (props) => {
  const { children, url } = props;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        const res = await fetch(url, {
          method: "GET",
        });
        if (!res.ok || res.status < 200 || res.status >= 300) throw new Error(`HTTPS code: ${res.status}`);
        const dataRes = await res.json();
        setData(dataRes);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError(true);
      }
    };

    getData();
  }, [url]);
  return <div>{children({ data, loading, error })}</div>;
};

export default DataFetcher;
