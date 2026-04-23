import PropTypes from "prop-types";

import CallPurposeStat from "../../callPurposes/callPurposeStat";
import CallPurposeChart from "../../callPurposes/callPurposeChart";

const CallPurposeBlock = ({ auth, callPurposeStat, callPurposeChartData }) => {
  return (
    <div className="reports-content-wrapper">
      <div className="reports-content-block col-12 row-8">
        <div className="block-header">
          <h6 className="header-text">
            <b>Calls by purpose</b>
          </h6>
          <div className="right" />
        </div>
        <div className="block-body">
          <CallPurposeStat auth={auth} callPurposeStat={callPurposeStat} />
          <CallPurposeChart
            auth={auth}
            callPurposeChartData={callPurposeChartData}
          />
        </div>
      </div>
    </div>
  );
};

CallPurposeBlock.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callPurposeStat: PropTypes.instanceOf(Object).isRequired,
  callPurposeChartData: PropTypes.instanceOf(Object).isRequired
};

export default CallPurposeBlock;
