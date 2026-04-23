import PropTypes from "prop-types";
import useSWR, { useSWRConfig } from "swr";
import { useMemo, useEffect, useCallback } from "react";

import { stringifyUrlAndParams } from "../../lib/object";

const emptyObject = {};

const useWithSWR = ({
  auth,
  // online,
  fetcher,
  fetchOn,
  baseUrl,
  setCallbacks,
  config = emptyObject,
  params = emptyObject
}) => {
  const { cache: swrCache } = useSWRConfig();

  const key = useMemo(() => stringifyUrlAndParams(baseUrl, { ...params }), [baseUrl, params]);

  const { data, isValidating, error, mutate } = useSWR(
    () => {
      // TODO: Test this again
      // NOTE: if (!online) throw "offline"; this causes an unwanted behaviour where cache is not returned and skeletons are rendered
      return !(fetchOn?.() || auth.organization.id) || key;
    },
    (path) => fetcher(path, params.normalize),
    config
  );

  const mutateData = useCallback(
    (newData, revalidate = false) => {
      return mutate((cache) => {
        const draft = { ...cache };
        Object.keys(newData).forEach((dataKey) => {
          if (newData[dataKey]) {
            draft[dataKey] = { ...(draft[dataKey] || {}), ...newData[dataKey] };
          }
        });
        return draft;
      }, revalidate);
    },
    [mutate]
  );

  const mutateDataResource = useCallback(
    (dataKey, id = undefined, attributes = undefined, value = undefined, revalidate = false) => {
      mutate((cache) => {
        const draft = { ...cache };
        draft[dataKey] = { ...cache[dataKey] };
        if (attributes) {
          draft[dataKey][id] = { ...cache[dataKey][id] };
          draft[dataKey][id].attributes = { ...cache[dataKey][id].attributes };
          Object.keys(attributes).forEach((attribute) => {
            draft[dataKey][id].attributes[attribute] = attributes[attribute];
          });
        } else if (id) {
          if (value === undefined) {
            delete draft[dataKey][id];
          } else {
            draft[dataKey][id] = value;
          }
        } else if (value) {
          draft[dataKey] = value;
        } else {
          delete draft[dataKey];
        }
        return draft;
      }, revalidate);
    },
    [mutate]
  );

  const clear = useCallback(() => {
    swrCache.delete(key);
  }, [key, swrCache]);

  useEffect(() => {
    if (setCallbacks) setCallbacks({ mutateData, mutateDataResource });
  }, [setCallbacks, mutateData, mutateDataResource]);

  return { data, clear, isValidating, error, mutateData, mutateDataResource };
};

useWithSWR.defaultProps = {
  online: false,
  auth: undefined,
  params: undefined,
  config: undefined,
  fetchOn: undefined,
  setCallbacks: undefined
};

useWithSWR.propTypes = {
  online: PropTypes.bool,
  fetchOn: PropTypes.func,
  setCallbacks: PropTypes.func,
  auth: PropTypes.instanceOf(Object),
  fetcher: PropTypes.func.isRequired,
  config: PropTypes.instanceOf(Object), // should be a stable prop if possible
  baseUrl: PropTypes.string.isRequired, // should be a stable prop if possible
  params: PropTypes.instanceOf(Object) // should be a stable prop
};

export { useWithSWR };

const WithSWR = ({
  auth,
  online,
  baseUrl,
  fetcher,
  fetchOn,
  children,
  setCallbacks,
  params = emptyObject,
  config = emptyObject
}) => {
  const { data, isValidating, error } = useWithSWR({
    auth,
    online,
    params,
    config,
    fetcher,
    baseUrl,
    fetchOn,
    setCallbacks
  });
  return children({ data, isValidating, error });
};

WithSWR.defaultProps = {
  online: false,
  auth: undefined,
  params: undefined,
  config: undefined,
  fetchOn: undefined,
  setCallbacks: undefined
};

WithSWR.propTypes = {
  online: PropTypes.bool,
  fetchOn: PropTypes.func,
  setCallbacks: PropTypes.func,
  fetcher: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object),
  children: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object), // should be a stable prop
  config: PropTypes.instanceOf(Object), // should be a stable prop if possible
  baseUrl: PropTypes.string.isRequired // should be a stable prop if possible
};

export default WithSWR;
