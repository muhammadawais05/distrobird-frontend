import { useMemo } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import getFragmentables from "../../actions/organizations/getFragmentables";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";
import { stringifyUrlAndParams, assignablesToSelectOptions } from "../../lib/object";

const FragmentablesSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  disabled,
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
  getFragmentables
}) => {
  const swrParams = useMemo(() => ({ query: "", per_page: 15, ...params }), [params]);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("fragmentablesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: swrParams,
    fetcher: getFragmentables
  });

  const defaultOptions = useMemo(() => {
    return data ? assignablesToSelectOptions(data) : [];
  }, [data]);

  let handleFragmentablesSearch = (value, callback) => {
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

    getFragmentables(url).then((response) => {
      callback(assignablesToSelectOptions(response));
    });
  };

  handleFragmentablesSearch = debounce(handleFragmentablesSearch, 300);

  const renderSkeleton = () => <Skeleton height={35} />;

  const renderComponent = () => {
    return (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
        disabled={disabled}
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
        loadOptions={handleFragmentablesSearch}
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

FragmentablesSearch.defaultProps = {
  params: {},
  multi: false,
  id: undefined,
  loading: false,
  disabled: false,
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

FragmentablesSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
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
  getFragmentables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getFragmentables })(FragmentablesSearch);
