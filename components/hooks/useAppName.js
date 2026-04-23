import { useMemo } from "react";

import useIsClient from "./useIsClient";
import { appName } from "../../lib/object";

const useAppName = () => {
  const isClient = useIsClient();

  const value = useMemo(() => {
    return isClient ? appName : "App";
  }, [isClient]);

  return value;
};

export default useAppName;
