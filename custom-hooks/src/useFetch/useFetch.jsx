import { useState, useEffect } from "react";
import { fetchApi } from "./fetchApi"; 
function useFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(fetchApi.FETCH_API)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
      });
  }, []);

  return { data };
}

export default useFetch;
