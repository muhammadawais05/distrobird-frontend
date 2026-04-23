import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useRef, useMemo } from "react";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import getChannels from "../../actions/channels/getChannels";
import { getPersonDefaultInfo } from "../../lib/resourceUtil/people";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const PeopleSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  online,
  params,
  onChange,
  usePortal,
  clearable,
  className,
  noDefaults,
  searchable,
  placeholder,
  getChannels,
  defaultValue,
  parseResults,
  cacheOptions,
  getOptionValue,
  getOptionLabel
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({
    query: "",
    ...params
  });

  const fetchOn = () => !noDefaults;

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("channelsPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getChannels,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    if (!data) return [];
    return parseResults
      ? parseResults(data)
      : Object.values(data?.channel || {}).map((channel) => {
          const { attributes } = channel;
          const person = data.person[attributes.person_id];
          const channelInfo = getPersonDefaultInfo(person, channel);

          return {
            value: attributes.id,
            person_id: person.id,
            channel: attributes.channel,
            initial: channelInfo.initial,
            imageUrl: channelInfo.imageUrl,
            colorCode: channelInfo.colorCode,
            name: person.attributes.full_name,
            // cards: person.attributes.unique_card_ids?.map((card_id) => {
            //   const card = { ...data.card[card_id].attributes };
            //   card.label = `xxxx xxxx xxxx ${card.last_four}`;
            //   card.value = card_id;
            //   return card;
            // }),
            label: `${person.attributes.full_name} ${attributes.channel}`.trim()
          };
        });
  }, [data, parseResults]);

  let handlePeopleSearch = (value, callback) => {
    const query = value.trim();
    if (!query.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, { query, ...params });

    getChannels(url)
      .then((response) => {
        if (parseResults) return callback(parseResults(response));

        const options = Object.values(response.channel || {}).map((channel) => {
          const { attributes } = channel;
          const person = response.person[attributes.person_id];
          const channelInfo = getPersonDefaultInfo(person, channel);

          return {
            value: attributes.id,
            person_id: person.id,
            channel: attributes.channel,
            initial: channelInfo.initial,
            imageUrl: channelInfo.imageUrl,
            colorCode: channelInfo.colorCode,
            name: person.attributes.full_name,
            cards: person.attributes.unique_card_ids?.map((cardId) => {
              const card = { ...response.card[cardId].attributes };
              card.label = `xxxx xxxx xxxx ${card.last_four}`;
              card.value = cardId;
              return card;
            }),
            label: `${person.attributes.full_name} ${attributes.channel}`.trim()
          };
        });
        return callback(options);
      })
      .catch(() => {
        callback([]);
      });
  };

  handlePeopleSearch = debounce(handlePeopleSearch, 300);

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
        loadOptions={handlePeopleSearch}
      />
    );
  };

  return (
    <SuspenseComponent
      auth={auth}
      data={data}
      hasData={!noDefaults}
      skeleton={renderSkeleton}
      component={renderComponent}
    />
  );
};

PeopleSearch.defaultProps = {
  params: {},
  multi: false,
  id: undefined,
  meta: undefined,
  usePortal: false,
  clearable: false,
  input: undefined,
  noDefaults: false,
  searchable: false,
  cacheOptions: false,
  onChange: undefined,
  className: undefined,
  parseResults: undefined,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined,
  placeholder: "Search by name, email or phone Number"
};

PeopleSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  onChange: PropTypes.func,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  noDefaults: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  parseResults: PropTypes.func,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  input: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  getChannels: PropTypes.func.isRequired,
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getChannels })(PeopleSearch);
