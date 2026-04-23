import PropTypes from "prop-types";

const Csat = ({ callableType }) => {
  return (
    <div className="input-group disabled">
      <div className="checkbox-group">
        <input
          disabled
          defaultValue=""
          type="checkbox"
          className="checkbox"
          id="settings-csat-survey"
        />
        <label className="checkbox-label">
          <b>Enable CSAT survey</b> <span className="tagged">Coming soon</span>
        </label>
      </div>
      <div className="input-sub-group offset">
        <p className="">
          {`Automatically send the contact an SMS survey at the end of every call
          from this ${callableType}`}
        </p>
        <br />
        <label className="input-label">Delay before SMS survey is sent</label>
        <div className="static-input-group">
          <input
            disabled
            type="text"
            defaultValue=""
            className="input-text static-right"
          />
          <div className="static-content right">mins</div>
        </div>
      </div>
    </div>
  );
};

Csat.propTypes = {
  callableType: PropTypes.string.isRequired
};

export default Csat;
