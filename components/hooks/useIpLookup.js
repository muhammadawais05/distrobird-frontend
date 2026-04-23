import axios from "axios";
import { useState, useCallback } from "react";

import CREDS from "../../config/creds";

export const useIpLookup = () => {
  const [country, setCountry] = useState();

  const lookup = useCallback(async (callback) => {
    try {
      // todo: whitelist ips
      const { data } = await axios.get(`https://ipapi.co/country?key=${CREDS.ipapi}`);
      setCountry(data);
      callback?.(data);
      return data;
    } catch (_) {
      // do nothing
      callback?.("");
      return undefined;
    }
  }, []);

  return { lookup, country };
};

export default useIpLookup;
