import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo } from "react";

import getPath from "../../config/url";
import { checkMemberCan } from "../common/can/member";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import { getGroups, createGroup } from "../../actions/groups";
import { CREATE_GROUPS } from "../../config/ability/constants";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";
import AsyncCreatableSelectInput from "../../components/inputs/selectInput/asyncSelectCreatable";

const createActions = [CREATE_GROUPS];

const GroupsSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  onChange,
  getGroups,
  creatable,
  usePortal,
  clearable,
  className,
  searchable,
  createGroup,
  placeholder,
  defaultValue,
  cacheOptions,
  getOptionValue,
  getOptionLabel
}) => {
  const swrParams = useRef({
    normalize: false,
    ...params
  });

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("groupsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const canCreateGroups = checkMemberCan({ auth, actions: createActions });

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getGroups,
    params: swrParams.current
  });

  const defaultOptions = (data?.data || []).map((group) => {
    return {
      value: group.id,
      label: group.attributes.name
    };
  });

  let handleGroupsSearch = (value, callback) => {
    const name = value.trim();
    if (!name.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl, {
      name,
      ...params
    });

    getGroups(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.map((group) => ({
          value: group.id,
          label: group.attributes.name
        }));
      }
      callback(options);
    });
  };

  handleGroupsSearch = debounce(handleGroupsSearch, 300);

  const renderSkeleton = () => <Skeleton height={35} />;

  const handleGroupChange = (values, actionMeta) => {
    if (
      actionMeta?.action === "select-option" ||
      actionMeta?.action === "remove-value"
    ) {
      onChange(values);
    } else if (actionMeta.action === "create-option") {
      if (!online) return;

      const last = values[values.length - 1];
      createGroup({ name: last.label }).then((response) => {
        const groupIds = [];
        const obj = Object.values(response.group)[0];
        values.forEach((elem) => {
          if (elem["__isNew__"]) {
            groupIds.push({ label: obj.attributes.name, value: obj.id });
          } else {
            groupIds.push({ ...elem });
          }
        });
        onChange(groupIds);
      });
    } else if (actionMeta.action === "clear") {
      onChange(null);
    }
  };

  const renderComponent = () => {
    return creatable && canCreateGroups ? (
      <AsyncCreatableSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
        className={className}
        usePortal={usePortal}
        clearable={clearable}
        searchable={searchable}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        onChange={handleGroupChange}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
        loadOptions={handleGroupsSearch}
        placeholder={
          placeholder || canCreateGroups
            ? "Search or create groups"
            : "Search groups"
        }
      />
    ) : (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
        className={className}
        usePortal={usePortal}
        clearable={clearable}
        searchable={searchable}
        placeholder={placeholder}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        onChange={handleGroupChange}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
        loadOptions={handleGroupsSearch}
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

GroupsSearch.defaultProps = {
  params: {},
  multi: false,
  loading: false,
  meta: undefined,
  creatable: false,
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

GroupsSearch.propTypes = {
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
  usePortal: PropTypes.bool,
  creatable: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  getGroups: PropTypes.func.isRequired,
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  createGroup: PropTypes.func.isRequired,
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getGroups, createGroup })(GroupsSearch);
