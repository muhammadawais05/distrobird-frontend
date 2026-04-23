import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import CREDS from "../../config/creds";
import { numberWithCommas } from "../../lib/number";
import { FORM_WITH_VALUES } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import { periodOptions } from "../../lib/resourceUtil/billing";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import SelectInput from "../../components/inputs/selectInput/selectInput";
import changePlatformSubcriptionBillingFrequency from "../../actions/platformSubscriptions/changePlatformSubcriptionBillingFrequency";

const BillingFrequencyModal = ({
  stbpp,
  online,
  openToastr,
  platformPlan,
  platformSubscription,
  afterBillingFrequencyUpdate,
  toggleShowBillingFrequencyModal,
  changePlatformSubcriptionBillingFrequency
}) => {
  const options = useMemo(() => {
    const { plans } = stbpp.attributes.restrictions;
    return plans.map((plan) => periodOptions[plan]);
  }, [stbpp.attributes.restrictions]);

  const initialValues = useMemo(() => {
    return {
      billing_frequency: periodOptions[platformPlan.attributes.interval]
    };
  }, [platformPlan]);

  const submit = useCallback(
    async (values) => {
      if (!online) return undefined;

      const params = {
        id: platformSubscription.id,
        interval: values.billing_frequency.value
      };

      dispatchOtherReplay(changePlatformSubcriptionBillingFrequency, params);

      return changePlatformSubcriptionBillingFrequency(params)
        .then((res) => {
          afterBillingFrequencyUpdate(res);
          openToastr(
            generalNotification({
              resource: "platform-subscriptions",
              notificationText: "Payment frequency updated successfully"
            })
          );
        })
        .catch();
    },
    [
      online,
      openToastr,
      platformSubscription.id,
      afterBillingFrequencyUpdate,
      changePlatformSubcriptionBillingFrequency
    ]
  );

  const licenseAmount = useCallback(
    (values) => {
      const {
        attributes: { amount, restrictions }
      } = stbpp;
      const discount = restrictions.discount?.[values.billing_frequency.value];
      let numberOfMonths = values.billing_frequency.value === "month" ? 1 : 12;
      if (discount?.months_free) numberOfMonths -= discount.months_free;
      return amount * numberOfMonths * platformPlan.attributes.quantity;
    },
    [platformPlan.attributes.quantity, stbpp]
  );

  return (
    <Form
      onSubmit={submit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ values, submitting, handleSubmit, hasValidationErrors }) => {
        const totalLicensesAmount = licenseAmount(values);
        const totalLicensesAmountWithTaxes =
          (CREDS.platformTaxRate / 100.0) * totalLicensesAmount + totalLicensesAmount;

        return (
          <>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Edit payment frequency</div>
              <div className="close-button" onClick={toggleShowBillingFrequencyModal} />
            </header>
            <div className="relay-modal-body form-body">
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Select billing frequency</div>
                </label>
                <Field options={options} component={SelectInput} name="billing_frequency" className="select-option" />
              </div>
              <div className="relay-modal-info-container">
                <div className="relay-modal-info-item">
                  <span>Total license bill</span>
                  <span>
                    <b>{`US ${numberWithCommas(totalLicensesAmount / 100.0)}`}</b>
                  </span>
                </div>
                <div className="relay-modal-info-item">
                  <span>Taxes &amp; fees</span>
                  <span>
                    <b className="has-text-red">{`${CREDS.platformTaxRate}%`}</b>
                  </span>
                </div>
                <div className="relay-modal-info-item total">
                  <span>
                    <b>Estimated total bill</b>
                  </span>
                  <span>
                    <b className="big-text">{`US ${numberWithCommas(totalLicensesAmountWithTaxes / 100.0)}`}</b>
                  </span>
                </div>
              </div>
            </div>
            <footer className="relay-modal-footer ">
              <button
                type="button"
                disabled={submitting}
                className="button is-outlined"
                onClick={toggleShowBillingFrequencyModal}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={
                  !online ||
                  submitting ||
                  hasValidationErrors ||
                  values.billing_frequency.value === platformPlan.attributes.interval
                }
                className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
              >
                {submitting ? "Saving" : "Save"}
              </button>
            </footer>
          </>
        );
      }}
    />
  );
};

BillingFrequencyModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired,
  platformPlan: PropTypes.instanceOf(Object).isRequired,
  afterBillingFrequencyUpdate: PropTypes.func.isRequired,
  toggleShowBillingFrequencyModal: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired,
  changePlatformSubcriptionBillingFrequency: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  changePlatformSubcriptionBillingFrequency
})(BillingFrequencyModal);
