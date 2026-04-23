import PropTypes from "prop-types";

const checkBoxSliderAccordion = ({ renderBody, isOpened, renderHeader, className }) => {
  return (
    <div className={`${className}${isOpened ? " is-opened" : ""}`}>
      {renderHeader()}
      {isOpened && renderBody()}
    </div>
  );
};

checkBoxSliderAccordion.propTypes = {
  isOpened: PropTypes.bool.isRequired,
  renderBody: PropTypes.func.isRequired,
  className: PropTypes.string.isRequired,
  renderHeader: PropTypes.func.isRequired
};

export default checkBoxSliderAccordion;
