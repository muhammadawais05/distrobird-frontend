import PropTypes from "prop-types";

const CallLimit = ({ callableType }) => {
  return (
    <div className="input-group disabled">
      <label className="input-label">
        <div className="label-text">
          Call limits <span className="tagged">Coming soon</span>
        </div>
      </label>
      <p className="input-info-text">
        {`Set a maximum number of outbound calls (campaign or one-off) to a
        contact within a 30-day window from this ${callableType}`}
      </p>
      <div className="static-input-group">
        <input
          disabled
          type="text"
          defaultValue=""
          id="30-day-call-limit"
          className="input-text static-right"
        />
        <div className="static-content right">calls</div>
      </div>
    </div>
  );
};

CallLimit.propTypes = {
  callableType: PropTypes.string.isRequired
};

export default CallLimit;
