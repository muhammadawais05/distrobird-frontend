import PropTypes from "prop-types";

import LineSkeleton from "../common/line";

const CallLog = () => {
  return (
    <div className="calls-slideout-body call-disposition is-active">
      <div className="call-disposition-block">
        <div className="input-group">
          <label className="input-label">
            <LineSkeleton width={100} height={15} />
          </label>
          <LineSkeleton height={35} />
        </div>
      </div>
      <div className="call-disposition-block">
        <div className="input-group">
          <label className="input-label">
            <LineSkeleton width={100} height={15} />
          </label>
          <LineSkeleton height={35} />
        </div>
      </div>
      <div className="call-disposition-block">
        <div className="input-group">
          <label className="input-label">
            <LineSkeleton width={100} height={15} />
          </label>
          <LineSkeleton height={35} />
        </div>
      </div>
      <div className="call-disposition-block">
        <div className="input-group">
          <label className="input-label">
            <LineSkeleton width={100} height={15} />
          </label>
          <LineSkeleton height={35} />
        </div>
      </div>
      <div className="call-disposition-block">
        <div className="input-group">
          <label className="input-label">
            <LineSkeleton width={100} height={14} />
          </label>
          <LineSkeleton height={70} />
        </div>
        <div className="call-log-card">
          <div className="call-log-card-header">
            <div>
              <b>
                <LineSkeleton width={100} height={15} />
              </b>
            </div>
          </div>
          <div className="call-log-card-body">
            <div className="call-log-block">
              <div className="input-group">
                <label className="input-label">
                  <LineSkeleton width={100} height={14} />
                </label>
                <LineSkeleton height={35} />
              </div>
            </div>
            <br />
            <div className="call-log-block">
              <div className="input-group">
                <label className="input-label">
                  <LineSkeleton width={100} height={14} />
                </label>
                <LineSkeleton height={35} />
              </div>
            </div>
            <br />
            <div className="call-log-block">
              <div className="input-group">
                <label className="input-label">
                  <LineSkeleton width={100} height={14} />
                </label>
                <LineSkeleton height={35} />
              </div>
            </div>
          </div>
        </div>
        <div className="call-log-card">
          <div className="call-log-card-header">
            <div>
              <b>
                <LineSkeleton width={100} height={15} />
              </b>
            </div>
          </div>
          <div className="call-log-card-body">
            <div className="call-log-block">
              <div className="input-group">
                <div className="toggle-block">
                  <LineSkeleton width={30} height={22} />
                  &nbsp;
                  <LineSkeleton width={100} height={15} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

CallLog.propTypes = {};

export default CallLog;
