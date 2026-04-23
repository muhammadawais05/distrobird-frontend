import PropTypes from "prop-types";
import { useRef, useCallback } from "react";

import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import { getCallPurposes } from "../../actions/callPurposes";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const CallPurposesSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  onChange,
  darkMode,
  usePortal,
  clearable,
  className,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  getOptionValue,
  getOptionLabel,
  getCallPurposes
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({
    normalize: false,
    ...params
  });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("callPurposesPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getCallPurposes,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = (data?.data?.data || []).map((cp) => {
    return {
      value: cp.id,
      label: cp.attributes.purpose
    };
  });

  let handleCallPurposesSearch = useCallback(
    (value, callback) => {
      const query = value.trim();
      if (!query.length) {
        callback(defaultOptions);
        return;
      }

      if (!online) return;

      const url = stringifyUrlAndParams(baseUrl.current, {
        query,
        ...params
      });

      getCallPurposes(url, false).then((response) => {
        let options = [];
        if (response.data) {
          options = response.data.data.map((cp) => ({
            value: cp.id,
            label: cp.attributes.purpose
          }));
        }
        callback(options);
      });
    },
    [defaultOptions, getCallPurposes, online, params]
  );

  handleCallPurposesSearch = debounce(handleCallPurposesSearch, 300);

  const renderSkeleton = useCallback(() => <Skeleton height={35} />, []);

  const renderComponent = useCallback(() => {
    return (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
        darkMode={darkMode}
        onChange={onChange}
        className={className}
        usePortal={usePortal}
        clearable={clearable}
        searchable={searchable}
        placeholder={placeholder}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
        loadOptions={handleCallPurposesSearch}
      />
    );
  }, [
    id,
    meta,
    input,
    multi,
    onChange,
    darkMode,
    usePortal,
    clearable,
    className,
    searchable,
    placeholder,
    cacheOptions,
    defaultValue,
    getOptionLabel,
    getOptionValue,
    defaultOptions,
    handleCallPurposesSearch
  ]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      component={renderComponent}
      data={loading ? undefined : data}
    />
  );
};

CallPurposesSearch.defaultProps = {
  params: {},
  multi: false,
  loading: false,
  meta: undefined,
  darkMode: false,
  usePortal: false,
  clearable: false,
  input: undefined,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  placeholder: undefined,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined
};

CallPurposesSearch.propTypes = {
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
  darkMode: PropTypes.bool,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  getCallPurposes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getCallPurposes })(CallPurposesSearch);
