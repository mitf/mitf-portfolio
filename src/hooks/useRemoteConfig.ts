import { useEffect, useState } from "react";
import { remoteConfig } from "../firebase/firebase-config";
import { fetchAndActivate, getValue } from "firebase/remote-config";

const useRemoteConfig = (key: string) => {
  const [value, setValue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAndActivate(remoteConfig)
      .then(() => {
        const raw = getValue(remoteConfig, key).asString();
        setValue(JSON.parse(raw));
      })
      .catch((err) => {
        console.error('Remote Config fetch failed:', err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, [key]);

  return { value, loading, error };
};

export default useRemoteConfig;