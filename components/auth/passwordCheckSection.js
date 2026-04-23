import PropTypes from "prop-types";

export default function PasswordCheckSection({
  wrapperClassName,
  passwordValueCheck
}) {
  return (
    <div className={wrapperClassName}>
      <div>
        <span className={passwordValueCheck.isLowerCase}>
          One lowercase character
        </span>
        <span className={passwordValueCheck.isUpperCase}>
          One uppercase character
        </span>
        <span className={passwordValueCheck.oneDigit}>One number</span>
      </div>
      <div>
        <span className={passwordValueCheck.specialCharacters}>
          One special character
        </span>
        <span className={passwordValueCheck.minimumLength}>
          8 characters minimum
        </span>
      </div>
    </div>
  );
}

PasswordCheckSection.propTypes = {
  wrapperClassName: PropTypes.string.isRequired,
  passwordValueCheck: PropTypes.shape({
    minimumLength: PropTypes.string.isRequired,
    isUpperCase: PropTypes.string.isRequired,
    isLowerCase: PropTypes.string.isRequired,
    oneDigit: PropTypes.string.isRequired,
    specialCharacters: PropTypes.string.isRequired
  }).isRequired
};
