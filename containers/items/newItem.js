import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Form, Field } from "react-final-form";

import getPath from "../../config/url";
import CREDS from "../../config/creds";
import { FORM_SUBSCRIPTION } from "../../config/form";
import TextArea from "../../components/inputs/textarea";
import createItem from "../../actions/items/createItem";
import NumberInput from "../../components/inputs/numberInput";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { dispatchOtherReplay, parse422Errors } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const NewItem = ({
  auth,
  online,
  cancel,
  afterSave,
  createItem,
  asyncValidate,
  organizationStat,
  updateOrganizationStat
}) => {
  const [error, setError] = useState();
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateItemName = async (e, onAsyncValidation) => {
    const name = e.target.value.trim();
    if (name) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name while offline."
        });
        return;
      }

      const url = getPath("validateItemName", {
        organization_id: auth.organization.id
      }).as;

      asyncValidate(url, { name }).then((response) => {
        if (response.valid) {
          onAsyncValidation({ asyncValidating: false });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Name has been taken"
          });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  const submit = (values) => {
    if (!online) return undefined;

    const item = {
      name: values.name,
      type: "for_charge",
      description: values.description || "",
      item_amounts_attributes: [{ amount: values.amount * 100 }]
    };

    dispatchOtherReplay(submit, values);

    return createItem({ item })
      .then((response) => {
        const payload = { items_count: organizationStat.items_count + 1 };
        updateOrganizationStat(payload);
        afterSave(response);
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_SUBSCRIPTION}
      render={({ form, hasValidationErrors, submitting, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <div className="input-group custom-fields-wrapper">
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-sub-group single-line">
              <div className="single-line-child item-name">
                <label className="input-label">Name</label>
                <AsyncValidateTextInput
                  name="name"
                  id="item-name"
                  placeholder=""
                  className="input-text"
                  onBlur={validateItemName}
                  validate={(value) => (value ? undefined : "Required")}
                  onChange={(e) => form.change("name", e.target.value)}
                  setAsyncValidatingState={setIsAsyncValidatingNameState}
                />
              </div>
              <div className="single-line-child item-amount">
                <label className="input-label">Amount</label>
                <Field
                  name="amount"
                  decimalPlaces={2}
                  className="input-text"
                  component={NumberInput}
                  min={CREDS.stripeMinAmount}
                  max={CREDS.stripeMaxAmount}
                  validate={(value) => (value ? undefined : "Required")}
                />
              </div>
            </div>
            <div className="input-sub-group">
              <label className="input-label">Description</label>
              <Field
                name="description"
                component={TextArea}
                className="input-textarea"
              />
            </div>
            {hasValidationErrors || !online || isAsyncValidatingName ? (
              ""
            ) : (
              <a
                className="form-link addition"
                onClick={() => {
                  if (!submitting) handleSubmit();
                }}
              >
                Save
              </a>
            )}
            {cancel ? <div className="delete-entry" onClick={cancel} /> : ""}
          </div>
        </form>
      )}
    />
  );
};

NewItem.defaultProps = {
  cancel: undefined
};

NewItem.propTypes = {
  cancel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  createItem: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  createItem,
  asyncValidate,
  updateOrganizationStat
})(NewItem);
