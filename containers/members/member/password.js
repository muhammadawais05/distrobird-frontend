import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useState, useCallback } from "react";

import PasswordShow from "../../common/passwordShow";
import TextInput from "../../../components/inputs/textInput";
import PasswordCheckSection from "../../../components/auth/passwordCheckSection";
import { required, checkPassword, validatePassword, composeValidators } from "../../../lib/resourceUtil/auth";

const Password = ({ values }) => {
  const [inputType, setInputType] = useState("password");
  const [passwordValueCheck, setPasswordValueCheck] = useState({});
  const [showPasswordCheck, setShowPasswordCheck] = useState(false);

  const checkPasswordValue = useCallback((value) => {
    setPasswordValueCheck(checkPassword(value));
  }, []);

  const validate = useCallback(composeValidators(required, validatePassword), []);

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Current Password</span>
        </label>
        <div className="input-has-icon">
          <Field
            type={inputType}
            component={TextInput}
            className="input-text"
            name="current_password"
            placeholder="Current Password"
            validate={(value) => (value ? undefined : "Current password is required")}
          />
          <PasswordShow inputType={inputType} setInputType={setInputType} />
        </div>
      </div>
      <div className="settings-dual-input-group">
        <div className="input-group">
          <label className="input-label">
            <span className="label-text">Enter new password</span>
          </label>
          <Field
            hideErrorText
            type="password"
            id="new_password"
            name="new_password"
            component={TextInput}
            className="input-text"
            placeholder="New Password"
            validate={(value) => {
              checkPasswordValue(value || "");
              return validate(value);
            }}
            onFocus={() => setShowPasswordCheck(true)}
          />
        </div>
        <div className="input-group">
          <label className="input-label" htmlFor="settings-fullname">
            <span className="label-text">Confirm Password </span>
          </label>
          <Field
            type="password"
            component={TextInput}
            className="input-text"
            name="confirm_password"
            placeholder="Re-enter New Password"
            validate={(value) => (value && value === values.new_password ? undefined : "Password mismatch")}
          />
        </div>
      </div>
      {showPasswordCheck && (
        <div className="input-group">
          <PasswordCheckSection wrapperClassName="settings-hint-line" passwordValueCheck={passwordValueCheck} />
        </div>
      )}
    </>
  );
};

Password.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired
};

export default Password;
