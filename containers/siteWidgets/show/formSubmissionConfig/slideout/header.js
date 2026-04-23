import PropTypes from "prop-types";

const FormSubmissionConfigHeader = ({ closeSlideOut }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">Form Submission Setup</div>
    </div>
    <div className="level-right header-action">
      <div className="close-button" onClick={closeSlideOut} />
    </div>
  </header>
);

FormSubmissionConfigHeader.propTypes = {
  closeSlideOut: PropTypes.func.isRequired
};

export default FormSubmissionConfigHeader;
