import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { Field, Form } from "react-final-form";

import PasswordShow from "../../common/passwordShow";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import TextInput from "../../../components/inputs/textInput";

const Login = ({ customStyles, getCards, email, asyncValidating }) => {
  const initialValues = useRef({ password: "", email });
  const [inputType, setInputType] = useState("password");

  return (
    <>
      <Field
        name="card"
        render={({ input: { onChange } }) => (
          <>
            <Form
              subscription={FORM_SUBSCRIPTION}
              initialValues={initialValues.current}
              onSubmit={values => getCards(values, onChange)}
              render={({ handleSubmit, hasValidationErrors, submitting }) => (
                <>
                  <div className="input-group">
                    <label
                      className="input-label"
                      htmlFor="payment-login-password"
                    >
                      Password
                    </label>
                    <div className="has-icon">
                      <Field
                        name="password"
                        type={inputType}
                        component={TextInput}
                        className="input-text"
                      />
                      <PasswordShow
                        inputType={inputType}
                        setInputType={setInputType}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    style={customStyles}
                    onClick={handleSubmit}
                    className="button is-link is-black"
                    disabled={
                      hasValidationErrors || submitting || asyncValidating
                    }
                  >
                    Login
                  </button>
                </>
              )}
            />
          </>
        )}
      />
      <div className="is-divider" data-content="or pay as guest" />
    </>
  );
};

Login.defaultProps = {
  email: "",
  customStyles: {}
};

Login.propTypes = {
  email: PropTypes.string,
  getCards: PropTypes.func.isRequired,
  asyncValidating: PropTypes.bool.isRequired,
  customStyles: PropTypes.objectOf(PropTypes.string)
};

export default Login;
