import PropTypes from "prop-types";

const StepDay = ({ step, day }) => {
  return <div className="step-info">{`Step ${step} — Day ${day}`}</div>;
};

StepDay.propTypes = {
  day: PropTypes.number.isRequired,
  step: PropTypes.number.isRequired
};

export default StepDay;
