import PropTypes from "prop-types";
import ValidationForm from "../../../../components/people/validationForm";

const ValidationInfo = ({ auth, online, submitting, peopleVocabulary, onSubmitForm, onCloseModal, dataToSubmit }) => {
  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Import {peopleVocabulary}</div>
        <div className="close-button" onClick={onCloseModal}></div>
      </header>
      <div className="progress-nav-wrapper">
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Upload CSV</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Manage columns</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">4</div>
          <div className="progress-nav-name">Manage Visibility</div>
        </div>
      </div>

      <ValidationForm online={online} auth={auth} dataToSubmit={dataToSubmit} />

      <footer className="relay-modal-footer">
        <button type="button" onClick={onCloseModal} className="button left is-outlined">
          Cancel
        </button>

        <button type="button" disabled={submitting} onClick={onSubmitForm} className="button is-link">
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
  peopleVocabulary: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default ValidationInfo;
