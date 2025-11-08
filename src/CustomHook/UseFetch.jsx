import React, { useEffect, useState } from "react";

export default function Hook(url) {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      fetch(url)
        .then((response) => {
          if (!response.ok) {
            throw Error("Fetch is not successful");
          } else {
            return response.json();
          }
        })
        .then((Data) => {
          setData(Data);
          setLoading(false);
          // console.log(data);
        })
        .catch((error) => {
          setError(error.message);
        });
    }, 2000);
  }, [url]);
  return { data, error, loading };
}
