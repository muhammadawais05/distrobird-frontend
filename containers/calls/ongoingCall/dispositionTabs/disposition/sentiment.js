import PropTypes from "prop-types";

import { CALL_SENTIMENTS } from "../../../../../lib/callUtil";

const Sentiment = ({ values, formChange }) => {
  return (
    <div className="dropdown-menu-background">
      <div className="dropdown-menu-generic-header-container">
        <h6 className="dropdown-menu-generic-header">Sentiment</h6>
      </div>
      <div className="dropdown-menu-script-inner">
        <div className="radio-select-group for-sentiment">
          {CALL_SENTIMENTS.map((sentiment) => (
            <>
              <input
                type="radio"
                name="sentiment"
                className="radio-select"
                value={sentiment.sentiment}
                id={sentiment.sentiment.toLowerCase()}
                checked={values.sentiment === sentiment.sentiment}
              />
              <label
                className="radio-select-label"
                onClick={() => formChange("sentiment", sentiment.sentiment)}
              >
                {sentiment.label}
              </label>
            </>
          ))}
        </div>
      </div>
    </div>
  );
};

Sentiment.propTypes = {
  formChange: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Sentiment;
