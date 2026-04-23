import PropTypes from "prop-types";

import EmailField from "../../../components/fields/emailField";
import useAppName from "../../../components/hooks/useAppName";

const Email = ({ form, checkUserExists, userExists, setAsyncValidating }) => {
  const appName = useAppName();

  return (
    <div className="input-group">
      <label className="input-label" htmlFor="payment-email">
        Email Address
      </label>
      <div className="success-input">
        <EmailField
          validateField
          placeholder=""
          id="widget-email"
          asyncValidateField
          change={form.change}
          className="input-text"
          onBlur={checkUserExists}
          setIsAsyncValidatingState={setAsyncValidating}
        />
        {userExists ? (
          <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130.2 130.2">
            <circle
              className="path circle"
              fill="none"
              stroke="#27ae60"
              strokeWidth="9"
              strokeMiterlimit="10"
              cx="65.1"
              cy="65.1"
              r="62.1"
            />
            <polyline
              className="path check"
              fill="none"
              stroke="#27ae60"
              strokeWidth="9"
              strokeLinecap="round"
              strokeMiterlimit="10"
              points="100.2,40.2 51.5,88.8 29.8,67.5 "
            />
          </svg>
        ) : (
          ""
        )}
      </div>
      {userExists ? (
        <div className="success-text">You have an existing {`${appName}`} account, login to continue</div>
      ) : (
        ""
      )}
    </div>
  );
};

Email.propTypes = {
  userExists: PropTypes.bool.isRequired,
  checkUserExists: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  setAsyncValidating: PropTypes.func.isRequired
};

export default Email;
