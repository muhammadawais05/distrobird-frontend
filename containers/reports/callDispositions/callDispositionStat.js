import PropTypes from "prop-types";

import { numberWithCommas2 } from "../../../lib/number";
import SuspenseComponent from "../../../components/suspense";
import { formatFloat, groupArrayByIndex } from "../../../lib/object";

const CallDispositionStat = ({ auth, callDispositionStat }) => {
  const { data, isValidating } = callDispositionStat;

  const callDispositionStatSkeleton = () => <></>;

  const renderCallDispositionsStat = data => {
    const values = Object.values(data.conference || {});
    const totalCount = values.reduce((sum, { attributes }) => {
      return (
        sum + attributes.inbound_calls_count + attributes.outbound_calls_count
      );
    }, 0);
    const groups = groupArrayByIndex(values, 6);
    return (
      <>
        {groups.map((group, groupIndex) => (
          <div
            key={`call-disposition-group-${groupIndex}`}
            className="stats-wrapper inline has-6"
          >
            {group.map(({ attributes }, index) => {
              const count =
                attributes.inbound_calls_count +
                attributes.outbound_calls_count;
              const countPercent = formatFloat(
                ((count / totalCount) * 100.0 || 0).toFixed(2)
              );
              return (
                <div
                  className="stats-group"
                  key={`call-disposition-stat-${groupIndex}-${index}`}
                >
                  <h6 className="stats-head">
                    {numberWithCommas2(
                      attributes.inbound_calls_count +
                        attributes.outbound_calls_count
                    )}
                  </h6>
                  <p className="stats-text">
                    {attributes.call_disposition_name}
                  </p>
                  <p className="stats-subtext">{`${countPercent}%`}</p>
                </div>
              );
            })}
          </div>
        ))}
      </>
    );
  };

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderCallDispositionsStat}
      skeleton={callDispositionStatSkeleton}
      data={isValidating ? undefined : data}
    />
  );
};

CallDispositionStat.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callDispositionStat: PropTypes.instanceOf(Object).isRequired
};

export default CallDispositionStat;
