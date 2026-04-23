import PropTypes from "prop-types";

const Steps = ({ currentStep, steps }) => {
  return (
    <div className="progress-nav-wrapper">
      {steps.map((step) => (
        <div
          key={step.step}
          className={`progress-nav${
            currentStep === step.step ? " current" : ""
          }${currentStep > step.step ? " done" : ""}`}
        >
          <div className="progress-nav-status">
            {currentStep > step.step ? (
              <i className="fas fa-sm fa-check" />
            ) : (
              step.step
            )}
          </div>
          <div className="progress-nav-name">{step.label}</div>
        </div>
      ))}
    </div>
  );
};

Steps.propTypes = {
  currentStep: PropTypes.number.isRequired,
  steps: PropTypes.instanceOf(Object).isRequired
};

export default Steps;
