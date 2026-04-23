import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useMemo, useEffect, useState } from "react";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import { getCallDispositions } from "../../actions/callDispositions";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const CallDispositionsSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  darkMode,
  onChange,
  usePortal,
  clearable,
  className,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  getOptionValue,
  getOptionLabel,
  getCallDispositions
}) => {
  const [swrParams, setSwrParams] = useState({ normalize: false, ...params });

  useEffect(() => {
    setSwrParams({ normalize: false, ...params });
  }, [params]);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("callDispositionsPath", {
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: swrParams,
    fetcher: getCallDispositions
  });

  const defaultOptions = useMemo(() => {
    return (data?.data?.data || []).map((cd) => {
      return {
        value: cd.id,
        label: cd.attributes.disposition
      };
    });
  }, [data?.data?.data]);

  let handleCallDispositionsSearch = (value, callback) => {
    const query = value.trim();
    if (!query.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl, {
      query,
      ...params
    });

    getCallDispositions(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.data.map((cd) => ({
          value: cd.id,
          label: cd.attributes.disposition
        }));
      }
      callback(options);
    });
  };

  handleCallDispositionsSearch = debounce(handleCallDispositionsSearch, 300);

  const renderSkeleton = () => <Skeleton height={35} />;

  const renderComponent = () => {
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
        loadOptions={handleCallDispositionsSearch}
      />
    );
  };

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

CallDispositionsSearch.defaultProps = {
  params: {},
  multi: false,
  id: undefined,
  loading: false,
  darkMode: false,
  meta: undefined,
  usePortal: false,
  clearable: false,
  input: undefined,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  className: undefined,
  placeholder: undefined,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined
};

CallDispositionsSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  darkMode: PropTypes.bool,
  onChange: PropTypes.func,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired,
  getCallDispositions: PropTypes.func.isRequired
};

export default connect(null, { getCallDispositions })(CallDispositionsSearch);
