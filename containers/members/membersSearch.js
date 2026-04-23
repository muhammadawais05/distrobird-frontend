import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useCallback, useMemo } from "react";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import getMembers from "../../actions/members/getMembers";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const MembersSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  value,
  online,
  params,
  loading,
  disabled,
  onChange,
  showValue,
  usePortal,
  clearable,
  className,
  getMembers,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  clearableValue,
  getOptionValue,
  getOptionLabel,
  backspaceRemovesValue
}) => {
  const baseUrl = useRef("");

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("membersPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const responseToOptions = useCallback((response) => {
    return Object.keys(response?.member || {}).map((memberId) => {
      const member = response.member[memberId];
      const role = response?.role?.[member.attributes.role_id];
      const status = response?.status?.[member.attributes.current_status_id];
      return {
        value: memberId,
        role: role?.attributes?.name,
        name: member.attributes.name,
        label: member.attributes.name,
        email: member.attributes.email,
        status: status?.attributes?.name,
        color_code: member.attributes.color_code,
        phone_number: member.attributes.phone_number,
        profile_picture_thumbnail: member.attributes.profile_picture_thumbnail
      };
    });
  }, []);

  const { data } = useWithSWR({
    auth,
    online,
    params,
    fetcher: getMembers,
    baseUrl: baseUrl.current
  });

  const defaultOptions = useMemo(() => {
    return responseToOptions(data);
  }, [data, responseToOptions]);

  let handleMembersSearch = (val, callback) => {
    const query = val.trim();
    if (!query.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, {
      ...params,
      query
    });

    getMembers(url).then((response) => {
      callback(responseToOptions(response));
    });
  };

  handleMembersSearch = debounce(handleMembersSearch, 300);

  const renderSkeleton = () => <Skeleton height={35} />;

  const renderComponent = () => {
    return (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
        value={value}
        disabled={disabled}
        onChange={onChange}
        showValue={showValue}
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
        clearableValue={clearableValue}
        loadOptions={handleMembersSearch}
        backspaceRemovesValue={backspaceRemovesValue}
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

MembersSearch.defaultProps = {
  params: {},
  multi: false,
  className: "",
  id: undefined,
  loading: false,
  disabled: false,
  meta: undefined,
  showValue: true,
  usePortal: false,
  clearable: false,
  input: undefined,
  value: undefined,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  clearableValue: true,
  placeholder: undefined,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined,
  backspaceRemovesValue: true
};

MembersSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  showValue: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  clearableValue: PropTypes.bool,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  input: PropTypes.instanceOf(Object),
  value: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  getMembers: PropTypes.func.isRequired,
  backspaceRemovesValue: PropTypes.bool,
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getMembers })(MembersSearch);
