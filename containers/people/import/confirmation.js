import Link from "next/link";
import PropTypes from "prop-types";

const Confirmation = ({ id, onCloseModal, modalHeader }) => {
  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">{modalHeader.title}</div>
        <div className="close-button" onClick={onCloseModal} />
      </header>
      <div className="progress-nav-wrapper">
        {modalHeader.subHeadings.map((item) => (
          <div className="progress-nav done" key={item}>
            <div className="progress-nav-status">
              <i className="fas fa-sm fa-check" />
            </div>
            <div className="progress-nav-name">{item}</div>
          </div>
        ))}
      </div>
      <div className="relay-modal-body form-body">
        <p className="relay-modal-info">
          We're importing your data! It should be available on your dashboard in
          a few minutes .. ID {"----->>>"} {id}
        </p>
        <h6 className="relay-modal-head">Import in progress</h6>
      </div>
      <footer className="relay-modal-footer">
        <Link href="/import-errors">
          <button type="button" className="button is-outlined">
            View Import Errors
          </button>
        </Link>
        <button type="button" className="button is-link" onClick={onCloseModal}>
          Close
        </button>
      </footer>
    </>
  );
};

Confirmation.propTypes = {
  id: PropTypes.number.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  modalHeader: PropTypes.instanceOf(Object).isRequired
};

export default Confirmation;
