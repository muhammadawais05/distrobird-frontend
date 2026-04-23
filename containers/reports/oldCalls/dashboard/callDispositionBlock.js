import PropTypes from "prop-types";

import CallDispositionStat from "../../callDispositions/callDispositionStat";
import CallDispositionChart from "../../callDispositions/callDispositionChart";

const CallDispositionBlock = ({
  auth,
  callDispositionStat,
  callDispositionChartData
}) => {
  return (
    <div className="reports-content-wrapper">
      <div className="reports-content-block col-12 row-8">
        <div className="block-header">
          <h6 className="header-text">
            <b>Calls by disposition code</b>
          </h6>
          <div className="right" />
        </div>
        <div className="block-body">
          <CallDispositionStat
            auth={auth}
            callDispositionStat={callDispositionStat}
          />
          <CallDispositionChart
            auth={auth}
            callDispositionChartData={callDispositionChartData}
          />
        </div>
      </div>
    </div>
  );
};

CallDispositionBlock.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callDispositionStat: PropTypes.instanceOf(Object).isRequired,
  callDispositionChartData: PropTypes.instanceOf(Object).isRequired
};

export default CallDispositionBlock;
