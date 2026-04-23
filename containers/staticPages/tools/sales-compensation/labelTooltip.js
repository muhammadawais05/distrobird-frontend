import PropTypes from "prop-types";
import Image from "../../../../components/image";
import tooltipIconImage from "../../../../public/images/tooltip-icon.svg";

const LabelTooltip = ({ label, info }) => (
  <label htmlFor="commision-rate" className="input-label">
    {label()}
    <div className="tooltip-group">
      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
      <div className="tooltip-content">
        {info}
        <div className="tooltip-content-ext" />
      </div>
    </div>
  </label>
);

LabelTooltip.propTypes = {
  label: PropTypes.func.isRequired,
  info: PropTypes.string.isRequired
};

export default LabelTooltip;
