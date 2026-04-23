import { useRef } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import { getTemplates } from "../../actions/templates";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const TemplatesSearch = ({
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
  getTemplates,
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
    baseUrl.current = getPath("templatesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getTemplates,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = (data?.data || []).map((template) => {
    return {
      value: template.id,
      label: template.attributes.name
    };
  });

  let handleTemplatesSearch = (value, callback) => {
    const name = value.trim();
    if (!name.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, {
      name,
      ...params
    });

    getTemplates(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.map((template) => ({
          value: template.id,
          label: template.attributes.name
        }));
      }
      callback(options);
    });
  };

  handleTemplatesSearch = debounce(handleTemplatesSearch, 300);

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
        loadOptions={handleTemplatesSearch}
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

TemplatesSearch.defaultProps = {
  params: {},
  multi: false,
  loading: false,
  meta: undefined,
  usePortal: false,
  clearable: false,
  input: undefined,
  searchable: false,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  placeholder: undefined,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined
};

TemplatesSearch.propTypes = {
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
  usePortal: PropTypes.bool,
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
  getTemplates: PropTypes.func.isRequired,
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTemplates })(TemplatesSearch);
