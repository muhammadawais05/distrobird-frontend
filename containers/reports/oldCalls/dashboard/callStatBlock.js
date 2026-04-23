import PropTypes from "prop-types";

import { numberWithCommas2 } from "../../../../lib/number";
import SuspenseComponent from "../../../../components/suspense";
import { generateCallStat } from "../../../../lib/resourceUtil/reports/conferences";

const CallStatBlock = ({ auth, callStat }) => {
  const callStatSkeleton = () => <></>;

  const renderCallStat = data => {
    const stat = generateCallStat(data);
    return (
      <div className="reports-wrapper free-form">
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <h3 className="data-head">{numberWithCommas2(stat.calls_count)}</h3>
            <p className="data-text">Total Calls</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.inbound_calls_count)}
            </h3>
            <p className="data-text">Inbound</p>
            <p className="data-subtext">{`${stat.inbound_calls_percent}%`}</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.outbound_calls_count)}
            </h3>
            <p className="data-text">Outbound</p>
            <p className="data-subtext">{`${stat.outbound_calls_percent}%`}</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{`${stat.campaign_outbound_calls_percent}%`}</h3>
            <p className="data-text">Outbound Call Campaigns</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{`${stat.one_off_outbound_percent}%`}</h3>
            <p className="data-text">One-off Outbound</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.missed_calls_count)}
            </h3>
            <p className="data-text">Missed calls</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
        </div>
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.abandoned_calls_count)}
            </h3>
            <p className="data-text">Abandoned calls</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.short_abandoned_calls_count)}
            </h3>
            <p className="data-text">Short abandoned calls</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.callback_requests_count)}
            </h3>
            <p className="data-text">Call Back Requests</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.deflected_calls_count)}
            </h3>
            <p className="data-text">Deflected</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(stat.call_duration_total / 60 || 0)}
            </h3>
            <p className="data-text">Total Duration in Minutes</p>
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
      component={renderCallStat}
      skeleton={callStatSkeleton}
      data={isValidating ? undefined : data}
    />
  );
};

CallStatBlock.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callStat: PropTypes.instanceOf(Object).isRequired
};

export default CallStatBlock;
