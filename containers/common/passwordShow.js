import PropTypes from "prop-types";

import Image from "../../components/image";
import eyeImage from "../../public/images/eye.svg";
import eyeOffImage from "../../public/images/eye-off.svg";

const PasswordShow = ({ setInputType, inputType }) => {
  const onShowText = () => setInputType(inputType === "text" ? "password" : "text");

  return (
    <span onClick={onShowText} className="onboarding-input-icon">
      {inputType === "text" ? (
        <Image className="active" alt="password hidden" src={eyeOffImage} />
      ) : (
        <Image className="active" alt="password open" src={eyeImage} />
      )}
    </span>
  );
};

PasswordShow.propTypes = {
  inputType: PropTypes.string.isRequired,
  setInputType: PropTypes.func.isRequired
};

export default PasswordShow;
