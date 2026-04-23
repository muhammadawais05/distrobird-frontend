import PropTypes from "prop-types";

import Products from "./products";
import Subscribe from "./subscribe";

const tabs = [Products, Subscribe];

const Form = ({
  auth,
  form,
  online,
  stripe,
  stbpps,
  values,
  nextTab,
  prevTab,
  cardError,
  closeModal,
  currentTab,
  submitting,
  handleSubmit,
  canBuyLicense,
  hasValidationErrors,
  platformFeaturesData,
  platformSubscriptionsByStbpp
}) => {
  const Tab = tabs[currentTab];

  return (
    <>
      <div className="relay-modal-body form-body no-scroll">
        <Tab
          auth={auth}
          form={form}
          online={online}
          stripe={stripe}
          stbpps={stbpps}
          values={values}
          cardError={cardError}
          platformFeaturesData={platformFeaturesData}
          platformSubscriptionsByStbpp={platformSubscriptionsByStbpp}
        />
      </div>
      <footer className="relay-modal-footer">
        <button type="button" className="button is-outlined" onClick={currentTab ? prevTab : closeModal}>
          {currentTab ? "Back" : "Cancel"}
        </button>
        <button
          type="button"
          disabled={submitting || hasValidationErrors || (currentTab && !stripe)}
          onClick={currentTab || !canBuyLicense ? handleSubmit : nextTab}
          className={`button is-link${submitting ? " is-loading-custom" : ""}`}
        >
          {canBuyLicense && currentTab ? "Upgrade" : null}
          {canBuyLicense && !currentTab ? "Next" : null}
          {!canBuyLicense ? "Request license" : null}
        </button>
      </footer>
    </>
  );
};

Form.propTypes = {
  online: PropTypes.bool.isRequired,
  nextTab: PropTypes.func.isRequired,
  prevTab: PropTypes.func.isRequired,
  submitting: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  cardError: PropTypes.string.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  currentTab: PropTypes.number.isRequired,
  canBuyLicense: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  stripe: PropTypes.instanceOf(Object).isRequired,
  stbpps: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  platformFeaturesData: PropTypes.instanceOf(Object).isRequired,
  platformSubscriptionsByStbpp: PropTypes.instanceOf(Object).isRequired
};

export default Form;
