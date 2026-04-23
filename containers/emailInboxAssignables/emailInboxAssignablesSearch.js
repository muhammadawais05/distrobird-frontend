import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useCallback, useMemo } from "react";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";
import getEmailInboxAssignables from "../../actions/emailInboxAssignables/getEmailInboxAssignables";

// TODO eslint not working

const EmailInboxAssignablesSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  onChange,
  clearable,
  className,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  getOptionValue,
  getOptionLabel,
  getEmailInboxAssignables
}) => {
  const swrParams = useRef({ normalize: false, ...params });

  const baseUrl = useMemo(
    () =>
      auth.organization?.id
        ? getPath("emailInboxAssignablesPath", {
            organization_id: auth.organization.id
          }).route
        : undefined,
    [auth.organization?.id]
  );

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: swrParams.current,
    fetcher: getEmailInboxAssignables
  });

  const defaultOptions = useMemo(
    () =>
      (data?.data || []).map((emailInboxAssignable) => {
        return {
          value: emailInboxAssignable.id,
          label: emailInboxAssignable.attributes.source
        };
      }),
    [data?.data]
  );

  let handleEmailInboxAssignablesSearch = useCallback(
    (value, callback) => {
      const email = value.trim();
      if (!email.length) {
        callback(defaultOptions);
        return;
      }

      if (!online) return;

      const url = stringifyUrlAndParams(baseUrl, { email, ...params });

      getEmailInboxAssignables(url, false).then((response) => {
        let options = [];
        if (response.data) {
          options = response.data.map((emailInboxAssignable) => ({
            value: emailInboxAssignable.id,
            label: emailInboxAssignable.attributes.source
          }));
        }
        callback(options);
      });
    },
    [getEmailInboxAssignables, defaultOptions, params, baseUrl, online]
  );

  handleEmailInboxAssignablesSearch = debounce(handleEmailInboxAssignablesSearch, 300);

  const renderSkeleton = useCallback(() => <Skeleton height={35} />, []);

  const renderComponent = () => {
    return (
      <AsyncSelectInput
        id={id}
        meta={meta}
        multi={multi}
        input={input}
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
        loadOptions={handleEmailInboxAssignablesSearch}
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

EmailInboxAssignablesSearch.defaultProps = {
  params: {},
  multi: false,
  loading: false,
  meta: undefined,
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

EmailInboxAssignablesSearch.propTypes = {
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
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
  auth: PropTypes.instanceOf(Object).isRequired,
  getEmailInboxAssignables: PropTypes.func.isRequired
};

export default connect(null, { getEmailInboxAssignables })(EmailInboxAssignablesSearch);
