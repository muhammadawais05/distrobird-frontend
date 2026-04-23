import { useState } from "react";
import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextInput from "../inputs/textInput";
import OnFormFieldChange from "../onFormFieldChange";
import PasswordShow from "../../containers/common/passwordShow";
import { required, validatePassword, composeValidators } from "../../lib/resourceUtil/auth";

export default function PasswordField({ id, name, onChange, placeholder, passwordClassName, validatePasswordField }) {
  const [inputType, setInputType] = useState("password");

  return (
    <div className={passwordClassName}>
      <label htmlFor="work-email">Password</label>
      {/* <div className="has-icon"> */}
      <Field
        type={inputType}
        id={id || "password"}
        component={TextInput}
        name={name || "password"}
        className="onboarding-form-control"
        placeholder={placeholder || "Password"}
        validate={validatePasswordField ? composeValidators(required, validatePassword) : required}
      />
      <PasswordShow inputType={inputType} setInputType={setInputType} />
      {/* </div> */}
      {onChange && <OnFormFieldChange field={name || "password"} onChange={onChange || undefined} />}
    </div>
  );
}

PasswordField.defaultProps = {
  id: undefined,
  name: undefined,
  onChange: undefined,
  passwordClassName: "",
  placeholder: undefined,
  validatePasswordField: undefined
};

PasswordField.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  passwordClassName: PropTypes.string,
  validatePasswordField: PropTypes.bool
};
