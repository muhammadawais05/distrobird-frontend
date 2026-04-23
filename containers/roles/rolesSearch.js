import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo } from "react";

import getPath from "../../config/url";
import { getRoles } from "../../actions/roles";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const RolesSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  getRoles,
  onChange,
  usePortal,
  clearable,
  className,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  getOptionValue,
  getOptionLabel
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({
    normalize: false,
    ...params
  });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("rolesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getRoles,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    return (data?.data || []).map((role) => {
      return {
        value: role.id,
        label: role.attributes.name
      };
    });
  }, [data]);

  let handleRolesSearch = (value, callback) => {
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

    getRoles(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.map((role) => ({
          value: role.id,
          label: role.attributes.name
        }));
      }
      callback(options);
    });
  };

  handleRolesSearch = debounce(handleRolesSearch, 300);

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
        loadOptions={handleRolesSearch}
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

RolesSearch.defaultProps = {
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

RolesSearch.propTypes = {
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
  getRoles: PropTypes.func.isRequired,
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getRoles })(RolesSearch);
