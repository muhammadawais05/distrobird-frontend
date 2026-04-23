import PropTypes from "prop-types";

import EnrichmentForm from "../../../../components/people/enrichmentForm";

const EnrichmentInfo = ({ nextStep, onCloseModal, dataToSubmit }) => {
  const callback = (values) => {
    dataToSubmit.enrichment_info = values;
  };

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
        <div className="progress-nav current">
          <div className="progress-nav-status">4</div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">5</div>
          <div className="progress-nav-name">Validate & import</div>
        </div>
      </div>

      <EnrichmentForm callback={callback} />

      <footer className="relay-modal-footer">
        <button
          type="button"
          onClick={onCloseModal}
          className="button left is-outlined"
        >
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
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default EnrichmentInfo;
