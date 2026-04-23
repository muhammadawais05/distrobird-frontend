import PropTypes from "prop-types";
import { useRef } from "react";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import { getTemplateFolders } from "../../actions/templateFolders";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const TemplateFoldersSearch = ({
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
  getOptionLabel,
  getTemplateFolders
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({ normalize: false, ...params });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("templateFoldersPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl: baseUrl.current,
    params: swrParams.current,
    fetcher: getTemplateFolders
  });

  const defaultOptions = (data?.data || []).map((templateFolder) => {
    return {
      value: templateFolder.id,
      label: templateFolder.attributes.name
    };
  });

  let handleTemplateFoldersSearch = (value, callback) => {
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

    getTemplateFolders(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.map((templateFolder) => ({
          value: templateFolder.id,
          label: templateFolder.attributes.name
        }));
      }
      callback(options);
    });
  };

  handleTemplateFoldersSearch = debounce(handleTemplateFoldersSearch, 300);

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
        loadOptions={handleTemplateFoldersSearch}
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

TemplateFoldersSearch.defaultProps = {
  params: {},
  multi: false,
  loading: false,
  meta: undefined,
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

TemplateFoldersSearch.propTypes = {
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
  defaultValue: PropTypes.instanceOf(Array),
  getTemplateFolders: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTemplateFolders })(TemplateFoldersSearch);
