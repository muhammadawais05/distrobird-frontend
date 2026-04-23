import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useEffect, useState } from "react";

import SuspenseComponent from "../../components/suspense";
import { sourceablesToSelectOptions } from "../../lib/object";
import getSourceables from "../../actions/organizations/getSourceables";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const SourceablesSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  onChange,
  usePortal,
  clearable,
  className,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  getOptionValue,
  getSourceables,
  getOptionLabel
}) => {
  const [defaultOptions, setDefaultOptions] = useState();

  useEffect(() => {
    if (!defaultOptions && online && auth.organization?.id) {
      getSourceables({ query: "", ...params }).then((response) => {
        setDefaultOptions(response ? sourceablesToSelectOptions(response) : []);
      });
    }
  }, [auth.organization?.id, params, online, defaultOptions, getSourceables]);

  let handleSourceablesSearch = (value, callback) => {
    const query = value.trim();
    if (!query.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    getSourceables({ query, ...params }).then((response) => {
      callback(sourceablesToSelectOptions(response));
    });
  };

  handleSourceablesSearch = debounce(handleSourceablesSearch, 300);

  const renderSkeleton = () => <Skeleton height={35} />;

  const renderComponent = () => {
    return (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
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
        loadOptions={handleSourceablesSearch}
      />
    );
  };

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      component={renderComponent}
      data={loading ? undefined : defaultOptions}
    />
  );
};

SourceablesSearch.defaultProps = {
  params: {},
  multi: false,
  id: undefined,
  loading: false,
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

SourceablesSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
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
  getSourceables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSourceables })(SourceablesSearch);
