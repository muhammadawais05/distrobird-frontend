import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../../config/url";
import EmailField from "../../../components/fields/emailField";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import { composeValidators, required, validateEmail } from "../../../lib/resourceUtil/auth";

const Email = ({
  auth,
  form,
  errors,
  online,
  currentEmail,
  asyncValidate,
  setOnAsyncValidation,
  setIsAsyncValidating
}) => {
  const onEmailBlur = (e, onAsyncValidation) => {
    const channel = e.target.value.trim();

    const validEmail = () => {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false,
        asyncWarningMessage: ""
      });
    };

    // Please run async validations only if there is a text input
    if (currentEmail !== channel && channel.length) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate email while offline."
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      asyncValidate(
        getPath("validateChannel", {
          organization_id: auth.organization.id
        }).as,
        { channel }
      ).then((response) => {
        if (response.success) {
          // todo this test fails for support@nexmo.com
          const asyncErrorMessage = response.response.reason?.length
            ? response.response.did_you_mean
              ? `Did you mean ${response.response.did_you_mean}`
              : "Email is invalid"
            : "";
          onAsyncValidation({
            asyncErrorMessage,
            asyncWarningMessage: "",
            asyncValidating: !!asyncErrorMessage
          });
        } else if (response.success === false || response.valid) {
          validEmail();
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncWarningMessage: "",
            asyncErrorMessage: "Email already exists"
          });
        }
      });
    } else {
      validEmail();
    }
  };

  return (
    <EmailField
      validateField
      name="channel"
      id="email-address"
      asyncValidateField
      placeholder="Email"
      change={form.change}
      onBlur={onEmailBlur}
      error={errors.channel}
      className="input-text"
      containerClassName="input-text-wrapper"
      setOnAsyncValidation={setOnAsyncValidation}
      setIsAsyncValidatingState={setIsAsyncValidating}
      validate={composeValidators(required, validateEmail)}
    />
  );
};

Email.defaultProps = {
  currentEmail: "",
  setOnAsyncValidation: undefined
};

Email.propTypes = {
  currentEmail: PropTypes.string,
  online: PropTypes.bool.isRequired,
  setOnAsyncValidation: PropTypes.func,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidating: PropTypes.func.isRequired
};

export default connect(null, { asyncValidate })(Email);
