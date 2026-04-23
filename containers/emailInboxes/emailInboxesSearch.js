import PropTypes from "prop-types";
import { useRef } from "react";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import getEmailInboxes from "../../actions/emailInboxes/getEmailInboxes";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

// TODO: we might not need this
const EmailInboxesSearch = ({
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
  getEmailInboxes
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({ normalize: false, ...params });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("emailInboxesPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getEmailInboxes,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = (data?.data || []).map((emailInbox) => {
    return {
      value: emailInbox.id,
      label: emailInbox.attributes.source
    };
  });

  let handleEmailInboxesSearch = (value, callback) => {
    const email = value.trim();
    if (!email.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, {
      email,
      ...params
    });

    getEmailInboxes(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.map((emailInbox) => ({
          value: emailInbox.id,
          label: emailInbox.attributes.source
        }));
      }
      callback(options);
    });
  };

  handleEmailInboxesSearch = debounce(handleEmailInboxesSearch, 300);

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
        clearable={clearable}
        searchable={searchable}
        placeholder={placeholder}
        cacheOptions={cacheOptions}
        defaultValue={defaultValue}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions={defaultOptions}
        loadOptions={handleEmailInboxesSearch}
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

EmailInboxesSearch.defaultProps = {
  params: {},
  multi: false,
  loading: false,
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

EmailInboxesSearch.propTypes = {
  multi: PropTypes.bool,
  loading: PropTypes.bool,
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
  getEmailInboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getEmailInboxes })(EmailInboxesSearch);
