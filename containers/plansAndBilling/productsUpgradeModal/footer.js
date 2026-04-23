import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Footer = ({
  auth,
  form,
  stripe,
  nextStep,
  prevStep,
  submitting,
  stepsCount,
  currentStep,
  handleSubmit,
  productMatrix,
  currentSubStep,
  selectedProduct,
  hasValidationErrors
}) => {
  const isFinalStep =
    currentStep.step === stepsCount &&
    currentSubStep === currentStep.maxSubStep;

  const renderButtons = () => (
    <>
      {selectedProduct ? null : (
        <button
          type="button"
          disabled={submitting}
          className="button is-outlined left"
          onClick={() => {
            form.change("continue_free_plan", true);
            handleSubmit();
          }}
        >
          Continue free trial
        </button>
      )}
      {currentStep.step === 1 && currentSubStep === 1 ? null : (
        <button type="button" onClick={prevStep} className="button is-outlined">
          Previous
        </button>
      )}
      <button
        type="button"
        onClick={isFinalStep ? handleSubmit : nextStep}
        className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
        disabled={submitting || hasValidationErrors || (isFinalStep && !stripe)}
      >
        {isFinalStep ? "Submit" : "Next"}
      </button>
    </>
  );

  const renderSkeleton = () => (
    <>
      <button type="button" className="button is-outlined left">
        <LineSkeleton width={100} height={20} />
      </button>
      <button type="button" className="button is-outlined">
        <LineSkeleton width={60} height={20} />
      </button>
      <button type="button" className="button is-outlined">
        <LineSkeleton width={60} height={20} />
      </button>
    </>
  );
  return (
    <footer className="relay-modal-footer">
      <SuspenseComponent
        hasData
        auth={auth}
        data={productMatrix}
        skeleton={renderSkeleton}
        component={renderButtons}
      />
    </footer>
  );
};

Footer.defaultProps = {
  stripe: undefined,
  productMatrix: undefined
};

Footer.propTypes = {
  nextStep: PropTypes.func.isRequired,
  prevStep: PropTypes.func.isRequired,
  stripe: PropTypes.instanceOf(Object),
  submitting: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  stepsCount: PropTypes.number.isRequired,
  selectedProduct: PropTypes.bool.isRequired,
  productMatrix: PropTypes.instanceOf(Object),
  currentSubStep: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  currentStep: PropTypes.instanceOf(Object).isRequired
};

export default Footer;
