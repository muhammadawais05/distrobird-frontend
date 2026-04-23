import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState } from "react";

import getPath from "../../config/url";
import FormLabel from "../../components/formLabel";
import { FORM_WITH_VALUES } from "../../config/form";
import OrganizationSearch from "../organizations/search";
import RadioInput from "../../components/inputs/radioInput";
import DatePicker from "../../components/inputs/datePicker";
import NumberInput from "../../components/inputs/numberInput";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { formatFloat, stringifyUrlAndParams } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const CouponModal = ({ online, coupon, closeModal, saveCoupon, organization, asyncValidate }) => {
  const initialValues = useRef({
    id: coupon?.id,
    name: coupon?.attributes.name,
    percent_off: coupon?.attributes.details.percent_off,
    duration: coupon?.attributes.details.duration || "once",
    max_redemptions: coupon?.attributes.details.max_redemptions,
    redeem_by: coupon?.attributes.details.redeem_by ? new Date(coupon.attributes.details.redeem_by * 1000) : undefined,
    duration_in_months: coupon?.attributes.details.duration_in_months,
    amount_off: coupon?.attributes.details.amount_off
      ? formatFloat(coupon.attributes.details.amount_off / 100)
      : undefined,
    discount_type: coupon?.attributes.details.percent_off ? "percent" : "amount",
    organization: organization ? { id: organization.attributes.id, name: organization.attributes.name } : undefined
  });
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateCouponName = async (e, onAsyncValidation) => {
    const name = e.target.value.trim();
    if (name) {
      if (coupon?.attributes.name.toLowerCase() === name.toLowerCase()) {
        onAsyncValidation({
          asyncValidating: false,
          asyncErrorMessage: ""
        });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name while offline."
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });
      const params = { name, id: coupon?.id };
      const url = stringifyUrlAndParams(getPath("adminValidateCouponPath").as, params);
      asyncValidate(url)
        .then((response) => {
          if (response.valid) {
            onAsyncValidation({
              asyncErrorMessage: "",
              asyncValidating: false
            });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Invalid coupon"
            });
          }
        })
        .catch(() => {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "There was an issue validating coupon name"
          });
        });
    } else {
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const submit = (values) => {
    if (!online) return;

    const params = {
      id: values.id,
      name: values.name,
      duration: values.duration
    };

    if (values.max_redemptions) params.max_redemptions = values.max_redemptions;
    if (["forever", "repeating"].includes(values.duration) && values.duration_in_months) {
      params.duration_in_months = values.duration_in_months;
    }
    if (values.discount_type === "amount") {
      params.amount_off = values.amount_off * 100;
    } else {
      params.percent_off = values.percent_off;
    }
    if (values.organization) {
      params.organization_id = values.organization.id;
    }
    params.redeem_by = Array.isArray(values.redeem_by) ? values.redeem_by[0] : values.redeem_by;
    return saveCoupon(params);
  };

  const disabled = !!coupon;

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        const { discount_type, duration } = values;

        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Create coupon</div>
              <div className="close-button" onClick={closeModal}></div>
            </header>
            <div className="relay-modal-body form-body">
              <div className="input-group">
                <FormLabel label="Coupon name" />
                <AsyncValidateTextInput
                  name="name"
                  id="coupon-name"
                  className="input-text"
                  onBlur={validateCouponName}
                  placeholder="Name without spaces"
                  validate={(val) => (val ? undefined : "Required")}
                  setAsyncValidatingState={setIsAsyncValidatingNameState}
                  onChange={(e) => form.change("name", e.target.value.trim())}
                />
              </div>
              <div className="input-group">
                <FormLabel label="Coupon discount type" />
                <div className="radio-button-group y-axis">
                  <div className="radio-button-wrapper">
                    <Field
                      type="radio"
                      value="amount"
                      label="Amount off"
                      disabled={disabled}
                      name="discount_type"
                      component={RadioInput}
                      className="radio-button"
                      labelClassName="radio-button-label"
                      onChange={(e) => {
                        if (disabled) return;

                        form.change("discount_type", e.target.value);
                        form.change("amount_off", undefined);
                        form.change("percent_off", undefined);
                      }}
                    />
                  </div>
                  {discount_type === "amount" && (
                    <div className="input-sub-group offset slide-down">
                      <Field
                        min={0}
                        disabled={disabled}
                        decimalPlaces={2}
                        name="amount_off"
                        placeholder="Amount"
                        className="input-text"
                        component={NumberInput}
                        validate={(val) => (val ? undefined : "Required")}
                      />
                    </div>
                  )}
                  <div className="radio-button-wrapper">
                    <Field
                      type="radio"
                      value="percent"
                      disabled={disabled}
                      name="discount_type"
                      label="Percentage off"
                      component={RadioInput}
                      className="radio-button"
                      labelClassName="radio-button-label"
                      onChange={(e) => {
                        if (disabled) return;

                        form.change("discount_type", e.target.value);
                        form.change("amount_off", undefined);
                        form.change("percent_off", undefined);
                      }}
                    />
                  </div>
                  {discount_type === "percent" && (
                    <div className="input-sub-group offset slide-down">
                      <Field
                        min={0}
                        max={100}
                        decimalPlaces={2}
                        name="percent_off"
                        disabled={disabled}
                        className="input-text"
                        component={NumberInput}
                        placeholder="Percentage"
                        validate={(val) => (val ? undefined : "Required")}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="input-group">
                <FormLabel label="Duration" />
                <div className="radio-button-group y-axis">
                  <div className="radio-button-wrapper">
                    <Field
                      type="radio"
                      label="Once"
                      value="once"
                      name="duration"
                      disabled={disabled}
                      component={RadioInput}
                      className="radio-button"
                      labelClassName="radio-button-label"
                      onChange={(e) => {
                        if (disabled) return;
                        if (duration === e.target.value) return;

                        form.change("duration", e.target.value);
                        form.change("max_redemptions", undefined);
                        form.change("duration_in_months", undefined);
                      }}
                    />
                  </div>
                  {duration === "once" && (
                    <div className="input-sub-group offset slide-down">
                      <Field
                        min={1}
                        isInteger
                        disabled={disabled}
                        name="max_redemptions"
                        className="input-text"
                        component={NumberInput}
                        placeholder="Maximum number of redemptions"
                      />
                    </div>
                  )}
                  <div className="radio-button-wrapper">
                    <Field
                      type="radio"
                      name="duration"
                      value="repeating"
                      label="Repeating"
                      disabled={disabled}
                      component={RadioInput}
                      className="radio-button"
                      labelClassName="radio-button-label"
                      onChange={(e) => {
                        if (disabled) return;
                        if (duration === e.target.value) return;

                        form.change("duration", e.target.value);
                        form.change("max_redemptions", undefined);
                        form.change("duration_in_months", undefined);
                      }}
                    />
                  </div>
                  {duration === "repeating" && (
                    <div className="input-sub-group offset slide-down">
                      <div className="single-line">
                        <div className="single-line-child">
                          <Field
                            min={1}
                            isInteger
                            disabled={disabled}
                            name="max_redemptions"
                            className="input-text"
                            component={NumberInput}
                            placeholder="Maximum number of redemptions"
                          />
                        </div>
                        <div className="single-line-child">
                          <Field
                            min={1}
                            isInteger
                            disabled={disabled}
                            className="input-text"
                            name="duration_in_months"
                            component={NumberInput}
                            placeholder="Duration in months"
                            validate={(val) => (val ? undefined : "Required")}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="radio-button-wrapper">
                    <Field
                      type="radio"
                      name="duration"
                      value="forever"
                      label="Forever"
                      disabled={disabled}
                      component={RadioInput}
                      className="radio-button"
                      labelClassName="radio-button-label"
                      onChange={(e) => {
                        if (disabled) return;
                        if (duration === e.target.value) return;

                        form.change("duration", e.target.value);
                        form.change("max_redemptions", undefined);
                        form.change("duration_in_months", undefined);
                      }}
                    />
                  </div>
                  {duration === "forever" && (
                    <div className="input-sub-group offset slide-down">
                      <Field
                        min={1}
                        isInteger
                        disabled={disabled}
                        name="max_redemptions"
                        className="input-text"
                        component={NumberInput}
                        placeholder="Maximum number of redemptions"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="input-group">
                <FormLabel label="Redeem by date" />
                <Field
                  name="redeem_by"
                  options={{
                    altInput: true,
                    minDate: "today",
                    altFormat: "J F, Y",
                    dateFormat: "d-m-Y",
                    clickOpens: !disabled
                  }}
                  component={DatePicker}
                  className="static-content"
                  onChange={(date) => {
                    if (disabled) return;
                    form.change("redeem_by", date);
                  }}
                  placeholder="Select custom date and time..."
                />
              </div>
              <div className="input-group">
                <FormLabel label="Choose organization" />
                <OrganizationSearch
                  online={online}
                  name="organization"
                  handleOptionSelect={(option) => form.change("organization", option)}
                />
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={closeModal} disabled={submitting} className="button is-outlined">
                Cancel
              </button>
              <div className="button-group">
                <button
                  type="submit"
                  className="button is-link"
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                >
                  {coupon ? "Update coupon" : "Create coupon"}
                </button>
              </div>
            </footer>
          </form>
        );
      }}
    />
  );
};

CouponModal.defaultProps = {
  coupon: undefined,
  organization: undefined
};

CouponModal.propTypes = {
  online: PropTypes.bool.isRequired,
  coupon: PropTypes.instanceOf(Object),
  closeModal: PropTypes.func.isRequired,
  saveCoupon: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object)
};

export default connect(null, { asyncValidate })(CouponModal);
