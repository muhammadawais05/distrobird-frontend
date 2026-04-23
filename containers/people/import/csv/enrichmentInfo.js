import PropTypes from "prop-types";
import EnrichmentForm from "../../../../components/people/enrichmentForm";

const EnrichmentInfo = ({ auth, nextStep, peopleVocabulary, onCloseModal, dataToSubmit }) => {
  const callback = (values) => {
    dataToSubmit.validate_email = values.validate_email;
    dataToSubmit.enrichment_info = values.enrichment_info;
  };

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Import {peopleVocabulary}</div>
        <div className="close-button" onClick={onCloseModal}></div>
      </header>
      <div className="progress-nav-wrapper">
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check"></i>
          </div>
          <div className="progress-nav-name">Upload CSV</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check"></i>
          </div>
          <div className="progress-nav-name">Manage columns</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">3</div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">4</div>
          <div className="progress-nav-name">Manage Visibility</div>
        </div>
      </div>

      <EnrichmentForm callback={callback} auth={auth} />

      <footer className="relay-modal-footer">
        <button type="button" onClick={onCloseModal} className="button left is-outlined">
          Cancel
        </button>
        <button type="submit" onClick={nextStep} className="button is-link">
          Continue
        </button>
      </footer>
    </>
  );
};

EnrichmentInfo.propTypes = {
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  peopleVocabulary: PropTypes.string.isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default EnrichmentInfo;
