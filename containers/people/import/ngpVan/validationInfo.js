import PropTypes from "prop-types";
import ValidationForm from "../../../../components/people/validationForm";

const ValidationInfo = ({
  auth,
  online,
  submitting,
  onSubmitForm,
  onCloseModal,
  dataToSubmit
}) => {
  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Import NGP List</div>
        <div className="close-button" onClick={onCloseModal} />
      </header>
      <div className="progress-nav-wrapper">
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Select Category</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Map Attributes</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Import List</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">5</div>
          <div className="progress-nav-name">Manage Visibility</div>
        </div>
      </div>

      <ValidationForm online={online} auth={auth} dataToSubmit={dataToSubmit} />

      <footer className="relay-modal-footer">
        <button
          type="button"
          className="button left is-outlined"
          onClick={onCloseModal}
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          onClick={onSubmitForm}
          className="button is-link"
        >
          Import Data
        </button>
      </footer>
    </>
  );
};

ValidationInfo.propTypes = {
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  onSubmitForm: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default ValidationInfo;
