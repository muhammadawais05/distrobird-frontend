import PropTypes from "prop-types";

import LineSkeleton from "../common/line";

const ConferenceReports = () => {
  return (
    <div className="reports-wrapper free-form">
      <div className="report-block level">
        <div className="level-item has-text-centered">
          <h3 className="data-head">
            <LineSkeleton width={50} height={30} />
          </h3>
          <p className="data-text">
            <LineSkeleton width={150} height={15} />
          </p>
        </div>
        <div className="level-item has-text-centered">
          <h3 className="data-head">
            <LineSkeleton width={50} height={30} />
          </h3>
          <p className="data-text">
            <LineSkeleton width={150} height={15} />
          </p>
        </div>
        <div className="level-item has-text-centered">
          <h3 className="data-head">
            <LineSkeleton width={50} height={30} />
          </h3>
          <p className="data-text">
            <LineSkeleton width={150} height={15} />
          </p>
        </div>
        <div className="level-item has-text-centered">
          <h3 className="data-head">
            <LineSkeleton width={50} height={30} />
          </h3>
          <p className="data-text">
            <LineSkeleton width={150} height={15} />
          </p>
        </div>
      </div>
    </div>
  );
};

ConferenceReports.propTypes = {};

export default ConferenceReports;
