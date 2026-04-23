import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo } from "react";

import getPath from "../../config/url";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import getAssignables from "../../actions/organizations/getAssignables";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";
import { stringifyUrlAndParams, assignablesToSelectOptions } from "../../lib/object";

const AssignablesSearch = ({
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
  getAssignables,
  getOptionLabel
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({ query: "", per_page: 15, ...params });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("assignablesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getAssignables,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    return data ? assignablesToSelectOptions(data) : [];
  }, [data]);

  let handleAssignablesSearch = (value, callback) => {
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

    getAssignables(url).then((response) => {
      callback(assignablesToSelectOptions(response));
    });
  };

  handleAssignablesSearch = debounce(handleAssignablesSearch, 300);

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
        loadOptions={handleAssignablesSearch}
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

AssignablesSearch.defaultProps = {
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

AssignablesSearch.propTypes = {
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
  getAssignables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getAssignables })(AssignablesSearch);
