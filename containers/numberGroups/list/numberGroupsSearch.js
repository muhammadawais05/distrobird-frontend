import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo } from "react";

import getPath from "../../../config/url";
import { stringifyUrlAndParams } from "../../../lib/object";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import getNumberGroups from "../../../actions/numberGroups/getNumberGroups";
import AsyncSelectInput from "../../../components/inputs/selectInput/asyncSelectInput";

const NumberGroupsSearch = ({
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
  clearable,
  className,
  searchable,
  defaultValue,
  cacheOptions,
  placeholder,
  getOptionValue,
  getOptionLabel,
  getNumberGroups
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({
    normalize: false,
    ...params
  });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("numberGroupsPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getNumberGroups,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    return (data?.data?.data || []).map((numberGroup) => {
      return {
        value: numberGroup.id,
        label: numberGroup.attributes.name
      };
    });
  }, [data]);

  let handleNumberGroupsSearch = (value, searchCallback) => {
    const name = value.trim();
    if (!name.length) {
      searchCallback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, {
      name,
      ...params
    });

    getNumberGroups(url, false).then((response) => {
      let options = [];
      if (response.data.data) {
        options = response.data.data.map((numberGroup) => ({
          value: numberGroup.id,
          label: numberGroup.attributes.name
        }));
      }
      searchCallback(options);
    });
  };

  handleNumberGroupsSearch = debounce(handleNumberGroupsSearch, 300);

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
        clearable={clearable}
        searchable={searchable}
        placeholder={placeholder}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
        loadOptions={handleNumberGroupsSearch}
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

NumberGroupsSearch.defaultProps = {
  params: {},
  multi: false,
  id: undefined,
  loading: false,
  disabled: false,
  meta: undefined,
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

NumberGroupsSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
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
  getNumberGroups: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getNumberGroups })(NumberGroupsSearch);
