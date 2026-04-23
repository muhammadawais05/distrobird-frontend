import PropTypes from "prop-types";

import { numberWithCommas2 } from "../../../../lib/number";
import SuspenseComponent from "../../../../components/suspense";
import { secondsToMinutes } from "../../../../lib/resourceUtil/reports/conferences";

const ActiveCallStat = ({ auth, callStat }) => {
  const activeCallStatSkeleton = () => <></>;

  const renderActiveCallStat = data => {
    const { attributes } = Object.values(data.conference)[0];
    const average_waiting_time = attributes.inbound_calls_count
      ? attributes.waiting_period_total / attributes.inbound_calls_count || 0
      : 0;
    return (
      <div className="reports-wrapper free-form">
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(
                attributes.inbound_calls_count + attributes.outbound_calls_count
              )}
            </h3>
            <p className="data-text">Active calls</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(attributes.inbound_calls_count)}
            </h3>
            <p className="data-text">Inbound</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(attributes.outbound_calls_count)}
            </h3>
            <p className="data-text">Outbound</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(attributes.ivr_calls_count)}
            </h3>
            <p className="data-text">In IVR</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(attributes.waiting_calls_count)}
            </h3>
            <p className="data-text">Queue</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {secondsToMinutes(average_waiting_time)}
            </h3>
            <p className="data-text">Avg. wait time</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
        </div>
      </div>
    );
  };

  const { data, isValidating } = callStat;

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderActiveCallStat}
      skeleton={activeCallStatSkeleton}
      data={isValidating ? undefined : data}
    />
  );
};

ActiveCallStat.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callStat: PropTypes.instanceOf(Object).isRequired
};

export default ActiveCallStat;
