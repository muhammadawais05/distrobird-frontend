import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo, useCallback } from "react";

import getPath from "../../config/url";
import { getTags } from "../../actions/tags";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const TagsSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  loading,
  getTags,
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
  const swrParams = useRef({
    normalize: false,
    ...params
  });

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return undefined;

    return getPath("tagsPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: getTags,
    baseUrl: baseUrl,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    return (data?.data.data || []).map((tag) => {
      return {
        value: tag.id,
        label: tag.attributes.name
      };
    });
  }, [data]);

  let handleTagsSearch = (value, callback) => {
    const query = value.trim();
    if (!query.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl, {
      query,
      ...params
    });

    getTags(url, false).then((response) => {
      let options = [];
      if (response.data) {
        options = response.data.data.map((tag) => ({
          value: tag.id,
          label: tag.attributes.name
        }));
      }
      callback(options);
    });
  };

  handleTagsSearch = useCallback(debounce(handleTagsSearch, 300), [handleTagsSearch]);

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
        loadOptions={handleTagsSearch}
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

TagsSearch.defaultProps = {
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

TagsSearch.propTypes = {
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
  getTags: PropTypes.func.isRequired,
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTags })(TagsSearch);
