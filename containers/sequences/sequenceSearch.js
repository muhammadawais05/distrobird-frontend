import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useMemo, useCallback } from "react";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import getSequences from "../../actions/sequences/getSequences";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const emptyObject = {};

const SequenceSearch = ({
  auth,
  meta,
  multi,
  input,
  value,
  online,
  params,
  loading,
  onChange,
  disabled,
  usePortal,
  clearable,
  className,
  searchable,
  placeholder,
  cacheOptions,
  getSequences,
  parseResults
}) => {
  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("sequencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    fetcher: getSequences
  });

  const forLikeCampaigns = useCallback(
    (res) => {
      if (parseResults) return parseResults(res);

      const options = [];
      if (res.sequence && res.sequence_item) {
        Object.values(res.sequence).forEach((sequence) => {
          sequence.attributes.sequence_item_ids.forEach((sequenceItemId) => {
            const sequenceItem = res.sequence_item[sequenceItemId];
            options.push({
              value: sequenceItemId,
              label: `${sequence.attributes.name} - ${sequenceItem.attributes.campaign_order}`
            });
          });
        });
      }
      return options;
    },
    [parseResults]
  );

  const forLikeName = useCallback(
    (res) =>
      Object.values(res.sequence || {}).map((sequence) => {
        return { value: sequence.id, label: sequence.attributes.name };
      }),
    []
  );

  const defaultOptions = useMemo(() => {
    return (params.type === "for_like_name" ? forLikeName : forLikeCampaigns)(
      data || {}
    );
  }, [data, forLikeCampaigns, forLikeName, params.type]);

  const handleTeamSearch = useCallback(
    (val, callback) => {
      const query = val.trim();
      if (!query.length) {
        callback([]);
        return;
      }

      if (!online) return;

      const url = stringifyUrlAndParams(baseUrl, {
        query,
        ...params
      });

      getSequences(url).then((res) => {
        // NOTE: if we need more types, consider passing in the parser function instead.
        const options = (params.type === "for_like_name"
          ? forLikeName
          : forLikeCampaigns)(res);
        callback(options.length ? options : defaultOptions);
      });
    },
    [
      online,
      params,
      baseUrl,
      forLikeName,
      getSequences,
      defaultOptions,
      forLikeCampaigns
    ]
  );

  const debounceHandleTeamSearch = useCallback(
    debounce(handleTeamSearch, 300),
    [handleTeamSearch]
  );

  const renderSkeleton = useCallback(() => <Skeleton height={35} />, []);

  const renderComponent = useCallback(() => {
    return (
      <AsyncSelectInput
        meta={meta}
        multi={multi}
        input={input}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={className}
        usePortal={usePortal}
        clearable={clearable}
        searchable={searchable}
        placeholder={placeholder}
        cacheOptions={cacheOptions}
        defaultOptions={defaultOptions}
        loadOptions={debounceHandleTeamSearch}
      />
    );
  }, [
    meta,
    multi,
    input,
    value,
    onChange,
    disabled,
    className,
    clearable,
    usePortal,
    searchable,
    placeholder,
    cacheOptions,
    defaultOptions,
    debounceHandleTeamSearch
  ]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      component={renderComponent}
      data={loading ? undefined : emptyObject}
    />
  );
};

SequenceSearch.defaultProps = {
  params: {},
  multi: false,
  className: "",
  loading: false,
  disabled: false,
  meta: undefined,
  usePortal: false,
  clearable: false,
  input: undefined,
  value: undefined,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  placeholder: undefined,
  parseResults: undefined
};

SequenceSearch.propTypes = {
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  cacheOptions: PropTypes.bool,
  parseResults: PropTypes.func,
  placeholder: PropTypes.string,
  online: PropTypes.bool.isRequired,
  value: PropTypes.instanceOf(Object),
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  meta: PropTypes.objectOf(PropTypes.any),
  getSequences: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSequences })(SequenceSearch);
