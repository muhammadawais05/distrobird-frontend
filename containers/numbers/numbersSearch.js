import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import Skeleton from "react-loading-skeleton";
import { useRef, useMemo } from "react";

import getPath from "../../config/url";
import getModel from "../../config/modelMap";
import getNumbers from "../../actions/numbers/getNumbers";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import { doNothing, stringifyUrlAndParams } from "../../lib/object";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const NumbersSearch = ({
  id,
  auth,
  meta,
  multi,
  input,
  config,
  online,
  params,
  loading,
  onChange,
  clearable,
  className,
  getNumbers,
  searchable,
  placeholder,
  defaultValue,
  cacheOptions,
  setCallbacks,
  getOptionValue,
  getOptionLabel
}) => {
  const baseUrl = useRef("");
  const swrParams = useRef({
    ...params
  });

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("numbersPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const { data } = useWithSWR({
    auth,
    config,
    online,
    setCallbacks,
    fetcher: getNumbers,
    baseUrl: baseUrl.current,
    params: swrParams.current
  });

  const defaultOptions = useMemo(() => {
    const arr = [];
    Object.values(data?.number || {}).forEach(
      ({
        id,
        attributes: { assignable_id, assignable_type, source, friendly_name }
      }) => {
        let assignable;
        let isYours = false;
        if (assignable_type === getModel("team")) {
          assignable = data.team[assignable_id];
        } else {
          assignable = data.member[assignable_id];
          if (`${auth.member.id}` === `${assignable_id}`) isYours = true;
        }
        arr.unshift({
          value: id,
          label: `${friendly_name || source} - ${
            isYours ? "You" : assignable.attributes.name
          }`
        });
      }
    );
    return arr;
  }, [auth, data]);

  let handleNumbersSearch = (value, callback) => {
    const number = value.trim();
    if (!number.length) {
      callback(defaultOptions);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl.current, {
      number,
      ...params
    });

    getNumbers(url).then((response) => {
      const options = [];
      Object.values(response.number || {}).forEach(
        ({
          id,
          attributes: { assignable_id, assignable_type, source, friendly_name }
        }) => {
          let assignable;
          if (assignable_type === getModel("team")) {
            assignable = response.team[assignable_id];
          } else {
            assignable = response.member[assignable_id];
          }
          options.unshift({
            value: id,
            label: `${friendly_name || source} - ${assignable.attributes.name}`
          });
        }
      );
      callback(options);
    });
  };

  handleNumbersSearch = debounce(handleNumbersSearch, 300);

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
        loadOptions={handleNumbersSearch}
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

NumbersSearch.defaultProps = {
  params: {},
  multi: false,
  id: undefined,
  loading: false,
  meta: undefined,
  clearable: false,
  input: undefined,
  searchable: false,
  config: undefined,
  cacheOptions: false,
  onChange: undefined,
  className: undefined,
  placeholder: undefined,
  setCallbacks: doNothing,
  defaultValue: undefined,
  getOptionValue: undefined,
  getOptionLabel: undefined
};

NumbersSearch.propTypes = {
  id: PropTypes.string,
  multi: PropTypes.bool,
  loading: PropTypes.bool,
  onChange: PropTypes.func,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  setCallbacks: PropTypes.func,
  cacheOptions: PropTypes.bool,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  input: PropTypes.instanceOf(Object),
  config: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  getNumbers: PropTypes.func.isRequired,
  meta: PropTypes.objectOf(PropTypes.any),
  defaultValue: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getNumbers })(NumbersSearch);
