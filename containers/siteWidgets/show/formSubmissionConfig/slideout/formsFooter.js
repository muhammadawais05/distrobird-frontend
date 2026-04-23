import PropTypes from "prop-types";

const FormSubmissionFormFooter = ({ disabled, handleSubmit }) => (
  <footer className="form-footer level">
    <div className="level-left">
      <div className="level-item" />
    </div>
    <div className="level-right">
      <div className="level-item">
        <button type="submit" disabled={disabled} onClick={handleSubmit} className="next button is-small is-link">
          Save
        </button>
      </div>
    </div>
  </footer>
);

FormSubmissionFormFooter.propTypes = {
  disabled: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired
};

export default FormSubmissionFormFooter;
