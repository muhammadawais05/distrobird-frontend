import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../../config/url";
import { phoneNumberIsInvalid } from "../../../lib/object";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import AsyncValidatePhoneInput from "../../../components/fields/asyncPhoneInput";

const PhoneNumber = ({
  auth,
  form,
  errors,
  online,
  values,
  asyncValidate,
  currentPhoneNumber,
  setOnAsyncValidation,
  setIsAsyncValidating
}) => {
  const onPhoneNumberBlur = (onAsyncValidation, channel) => {
    // Please run async validations only if there is a text input
    if (channel && currentPhoneNumber !== channel && channel.length) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncWarningMessage: "",
          asyncErrorMessage: "Can't validate phone number while offline."
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      asyncValidate(
        getPath("validateChannel", {
          organization_id: auth.organization.id
        }).as,
        { channel }
      ).then(({ valid }) => {
        onAsyncValidation({
          asyncValidating: !valid,
          asyncWarningMessage: "",
          asyncErrorMessage: valid ? "" : "Phone number already exists."
        });
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false,
        asyncWarningMessage: ""
      });
    }
  };

  return (
    <AsyncValidatePhoneInput
      name="channel"
      targetName="channel"
      error={errors.channel}
      id="person_phone_number"
      formChange={form.change}
      inputClassName="input-text"
      setOnAsyncValidation={setOnAsyncValidation}
      setAsyncValidatingState={setIsAsyncValidating}
      onBlur={(onAsyncValidation) => {
        onPhoneNumberBlur(onAsyncValidation, values.channel);
      }}
      validate={(num) => {
        if (num) {
          return phoneNumberIsInvalid("person_phone_number") ? "Phone number is invalid" : undefined;
        }
        return "Phone number is required";
      }}
    />
  );
};

PhoneNumber.defaultProps = {
  currentPhoneNumber: "",
  setOnAsyncValidation: undefined
};

PhoneNumber.propTypes = {
  online: PropTypes.bool.isRequired,
  currentPhoneNumber: PropTypes.string,
  setOnAsyncValidation: PropTypes.func,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidating: PropTypes.func.isRequired
};

export default connect(null, { asyncValidate })(PhoneNumber);
