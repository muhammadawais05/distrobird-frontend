import PropTypes from "prop-types";

import Image from "./image";
import tooltipIconImage from "../public/images/tooltip-icon.svg";

const FormLabel = ({ label, showTooltip }) => (
  <label className="input-label">
    <div className="label-text">{label}</div>
    {showTooltip ? (
      <div className="tooltip-group">
        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
        <div className="tooltip" />
      </div>
    ) : (
      ""
    )}
  </label>
);

FormLabel.defaultProps = {
  showTooltip: false
};

FormLabel.propTypes = {
  label: PropTypes.string.isRequired,
  showTooltip: PropTypes.bool
};

export default FormLabel;
