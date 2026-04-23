import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState } from "react";

import {
  gracePeriods,
  billingMethods,
  gracePeriodOptions,
  billingMethodOptions
} from "../../../lib/resourceUtil/admin";
import FormLabel from "../../../components/formLabel";
import { FORM_WITH_DIRTY_VALUES } from "../../../config/form";
import RadioInput from "../../../components/inputs/radioInput";
import NumberInput from "../../../components/inputs/numberInput";
import SelectField from "../../../components/fields/selectField";
import { dispatchOtherReplay, parse422Errors } from "../../../lib/object";
import adminUpdateOrganization from "../../../actions/organizations/adminUpdateOrganization";

const AccountForm = () => {
  return (
    <div className="input-sub-group offset slide-down">
      <div className="custom-fields-wrapper">
        <div className="input-sub-group-child">
          <label className="input-label">Bill via</label>
          <SelectField name="bill_via" className="input-select" options={billingMethodOptions} />
        </div>
        <div className="input-sub-group-child">
          <label className="input-label">Set/update payment terms</label>
          <Field isInteger name="net_term" className="input-text" component={NumberInput} />
        </div>
        <div className="input-sub-group-child">
          <label className="input-label">Postpaid account limit</label>
          <Field decimalPlaces={2} name="post_paid_limit" className="input-text" component={NumberInput} />
        </div>
        <div className="input-sub-group-child">
          <label className="input-label">Invoice grace period</label>
          <SelectField className="input-select" options={gracePeriodOptions} name="post_paid_grace_period" />
        </div>
      </div>
    </div>
  );
};

const AccountType = ({ auth, onAdd, online, partnerId, organization, adminUpdateOrganization }) => {
  const [error, setError] = useState(false);

  const finalForm = useRef();
  const { attributes } = organization;
  const initialValues = useRef({
    net_term: attributes.net_term,
    billing_mode: attributes.billing_mode,
    post_paid_limit: attributes.post_paid_limit,
    bill_via: billingMethods[attributes.bill_via],
    post_paid_grace_period: gracePeriods[attributes.post_paid_grace_period]
  });

  const submit = (values) => {
    if (!online) return undefined;
    if (auth.user.attributes.role !== "admin") return undefined;

    dispatchOtherReplay(submit, values);

    const params = {
      id: organization.id,
      billing_mode: values.billing_mode
    };
    if (values.acct_balance) params.acct_balance = parseFloat(values.acct_balance);
    if (partnerId) params.partner_id = partnerId;
    if (values.billing_mode !== "pre_paid") {
      params.bill_via = values.bill_via.value;
      params.net_term = values.net_term || null;
      params.post_paid_limit = values.post_paid_limit || null;
      params.post_paid_grace_period = values.post_paid_grace_period.value;
    } else {
      params.bill_via = null;
      params.net_term = null;
      params.post_paid_limit = null;
      params.post_paid_grace_period = 0;
    }
    return adminUpdateOrganization(params)
      .then((response) => {
        const org = response.organization[organization.id];
        response.organization[organization.id].attributes = { ...organization.attributes, ...org.attributes };
        onAdd(response);
        const { attributes: newAttributes } = response.organization[organization.id];
        setTimeout(() => {
          finalForm.current.reset({
            net_term: newAttributes.net_term,
            billing_mode: newAttributes.billing_mode,
            post_paid_limit: newAttributes.post_paid_limit,
            bill_via: billingMethods[newAttributes.bill_via],
            post_paid_grace_period: gracePeriods[newAttributes.post_paid_grace_period]
          });
        });
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_DIRTY_VALUES}
      initialValues={initialValues.current}
      render={({ form, dirty, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-group">
              <FormLabel label="Increase/Decrease account balance" />
              <Field
                allowNegative
                name="acct_balance"
                placeholder="ex: -500"
                className="input-text"
                component={NumberInput}
              />
            </div>
            <br />
            <div className="input-group">
              <FormLabel label="Account type" />
              <div className="radio-button-group y-axis">
                <div className="radio-button-wrapper">
                  <Field
                    type="radio"
                    label="Prepaid"
                    value="pre_paid"
                    name="billing_mode"
                    component={RadioInput}
                    className="radio-button"
                    labelClassName="radio-button-label"
                  />
                </div>
                <div className="radio-button-wrapper">
                  <Field
                    type="radio"
                    label="Postpaid"
                    value="post_paid"
                    name="billing_mode"
                    component={RadioInput}
                    className="radio-button"
                    labelClassName="radio-button-label"
                  />
                </div>
                {values.billing_mode === "post_paid" && <AccountForm />}
                <div className="radio-button-wrapper">
                  <Field
                    type="radio"
                    label="Hybrid"
                    value="split_paid"
                    name="billing_mode"
                    component={RadioInput}
                    className="radio-button"
                    labelClassName="radio-button-label"
                  />
                </div>
                {values.billing_mode === "split_paid" && <AccountForm />}
              </div>
            </div>
            {dirty && (
              <div className="user-info-block input-group is-marginless">
                <button
                  type="submit"
                  disabled={!online || submitting || hasValidationErrors}
                  className="button is-outlined input-sub-group slide-down"
                >
                  Save
                </button>
              </div>
            )}
          </form>
        );
      }}
    />
  );
};

AccountType.defaultProps = {
  partnerId: null
};

AccountType.propTypes = {
  partnerId: PropTypes.string,
  onAdd: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  adminUpdateOrganization: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { adminUpdateOrganization })(AccountType);
