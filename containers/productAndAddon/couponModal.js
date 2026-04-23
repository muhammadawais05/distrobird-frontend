import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useRef, useCallback } from "react";

import { numberWithCommas } from "../../lib/number";
import { FORM_WITH_VALUES } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import validateStripeCoupon from "../../actions/stripeCoupons/validateStripeCoupon";
import applyCouponToPlatformSubscription from "../../actions/platformSubscriptions/applyCouponToPlatformSubscription";

const CouponModal = ({
  close,
  online,
  afterSave,
  openToastr,
  platformPlan,
  platformSubscription,
  validateStripeCoupon,
  applyCouponToPlatformSubscription
}) => {
  const finalForm = useRef();

  const [coupon, setCoupon] = useState();
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateCoupon = useCallback(
    async (e, onAsyncValidation) => {
      const name = e.target.value.trim();
      if (name) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name while offline."
          });
          return;
        }

        onAsyncValidation({
          asyncValidating: true
        });
        const params = { name };
        validateStripeCoupon(params)
          .then((response) => {
            const stripeCoupon = Object.values(response.stripe_coupon)[0];
            setCoupon(stripeCoupon);
            finalForm.current.change("coupon_id", stripeCoupon.id);
            onAsyncValidation({
              asyncValidating: false
            });
          })
          .catch(() => {
            setCoupon(undefined);
            finalForm.current.change("coupon_id", undefined);
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Invalid coupon"
            });
          });
      } else {
        setCoupon(undefined);
        finalForm.current.change("coupon_id", undefined);
        onAsyncValidation({
          asyncErrorMessage: "",
          asyncValidating: false
        });
      }
    },
    [online, validateStripeCoupon]
  );

  const submit = useCallback(
    async (values) => {
      if (!online) return undefined;

      const params = {
        coupon_id: values.coupon_id,
        id: platformSubscription.id
      };
      dispatchOtherReplay(applyCouponToPlatformSubscription, params);

      return applyCouponToPlatformSubscription(params)
        .then((res) => {
          afterSave(res);
          openToastr(
            generalNotification({
              resource: "coupons",
              notificationText: "Coupon applied successfully"
            })
          );
        })
        .catch();
    },
    [online, afterSave, openToastr, platformSubscription.id, applyCouponToPlatformSubscription]
  );

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.code) errors.code = "Coupon is required";
    if (!values.coupon_id) errors.coupon_id = "Required";

    return errors;
  }, []);

  const licensesAmount = platformPlan.attributes.amount * platformPlan.attributes.quantity;

  return (
    <Form
      onSubmit={submit}
      validate={validate}
      subscription={FORM_WITH_VALUES}
      render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Apply coupon</div>
              <div className="close-button" onClick={close}></div>
            </header>
            <div className="relay-modal-body form-body">
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Coupon code</div>
                </label>
                <AsyncValidateTextInput
                  name="code"
                  className="input-text"
                  onBlur={validateCoupon}
                  onChange={(e) => form.change("code", e.target.value)}
                  setAsyncValidatingState={setIsAsyncValidatingNameState}
                />
              </div>
              <div className="relay-modal-info-container">
                <div className="relay-modal-info-item">
                  <span>Total licenses bill</span>
                  <span>
                    <b>{`US ${numberWithCommas(licensesAmount / 100.0)}`}</b>
                  </span>
                </div>
                {coupon ? (
                  <div className="relay-modal-info-item">
                    <span>{`${
                      coupon.attributes.details.percent_off
                        ? `${coupon.attributes.details.percent_off}%`
                        : `${numberWithCommas(coupon.attributes.details.amount_off / 100.0)}`
                    } Discount from coupon`}</span>
                    <span>
                      <b className="has-text-green">{`US ${
                        coupon.attributes.details.percent_off
                          ? `${numberWithCommas(
                              ((coupon.attributes.details.percent_off / 100.0) * platformPlan.attributes.amount) / 100.0
                            )}`
                          : `${numberWithCommas(coupon.attributes.details.amount_off / 100.0)}`
                      }`}</b>
                    </span>
                  </div>
                ) : null}
                <div className="relay-modal-info-item total">
                  <span>
                    <b>New Total licenses bill</b>
                  </span>
                  <span>
                    <b className="big-text">
                      {coupon
                        ? `US ${numberWithCommas(
                            (licensesAmount -
                              (coupon.attributes.details.percent_off
                                ? (coupon.attributes.details.percent_off / 100.0) * licensesAmount
                                : coupon.attributes.details.amount_off)) /
                              100.0
                          )}`
                        : `US ${numberWithCommas(licensesAmount / 100.0)}`}
                    </b>
                  </span>
                </div>
              </div>
            </div>
            <footer className="relay-modal-footer ">
              <button type="button" onClick={close} disabled={submitting} className="button is-outlined">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
              >
                {submitting ? "Applying" : "Apply"}
              </button>
            </footer>
          </>
        );
      }}
    />
  );
};

CouponModal.propTypes = {
  close: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  validateStripeCoupon: PropTypes.func.isRequired,
  platformPlan: PropTypes.instanceOf(Object).isRequired,
  applyCouponToPlatformSubscription: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  validateStripeCoupon,
  applyCouponToPlatformSubscription
})(CouponModal);
