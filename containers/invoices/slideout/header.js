import PropTypes from "prop-types";

const CreateInvoiceHeader = ({ closeSlideout }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">
        <i className="fas fa-check" />
        Request Payment
      </div>
    </div>
    <div className="level-right">
      <div className="level-item">
        <button
          type="button"
          className="button is-small is-outlined"
          onClick={closeSlideout}
        >
          Close
        </button>
      </div>
    </div>
  </header>
);

CreateInvoiceHeader.propTypes = {
  closeSlideout: PropTypes.func.isRequired
};

export default CreateInvoiceHeader;
