import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo } from "react";

import getPath from "../../config/url";
import { getTeams } from "../../actions/teams";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";
import AsyncCreatableSelectInput from "../../components/inputs/selectInput/asyncSelectCreatable";

const TeamsSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  value,
  online,
  params,
  loading,
  getTeams,
  onChange,
  usePortal,
  clearable,
  creatable,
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
    baseUrl.current = getPath("teamsPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getTeams,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    return (data?.data?.data || []).map((team) => {
      return {
        value: team.id,
        label: team.attributes.name
      };
    });
  }, [data]);

  let handleTeamSearch = (val, callback) => {
    const query = val.trim();
    if (!query.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, {
      query,
      ...params
    });

    getTeams(url, false).then((response) => {
      let options = [];
      if (response.data.data) {
        options = response.data.data.map((t) => ({
          value: t.id,
          label: t.attributes.name
        }));
      }
      callback(options);
    });
  };

  handleTeamSearch = debounce(handleTeamSearch, 300);

  const renderSkeleton = () => <Skeleton height={35} />;

  const renderComponent = () => {
    return creatable ? (
      <AsyncCreatableSelectInput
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
        loadOptions={handleTeamSearch}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
      />
    ) : (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
        value={value}
        onChange={onChange}
        className={className}
        usePortal={usePortal}
        clearable={clearable}
        searchable={searchable}
        placeholder={placeholder}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        loadOptions={handleTeamSearch}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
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

TeamsSearch.defaultProps = {
  params: {},
  multi: false,
  className: "",
  id: undefined,
  loading: false,
  meta: undefined,
  usePortal: false,
  clearable: false,
  input: undefined,
  creatable: false,
  value: undefined,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  placeholder: undefined,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined
};

TeamsSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
  usePortal: PropTypes.bool,
  creatable: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  getTeams: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Object),
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTeams })(TeamsSearch);
