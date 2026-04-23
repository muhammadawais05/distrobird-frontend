import PropTypes from "prop-types";
import { singular } from "pluralize";
import { connect } from "react-redux";
import { useState } from "react";

import { dispatchOtherReplay } from "../../../../lib/object";
import updatePerson from "../../../../actions/people/updatePerson";
import { orgVocab } from "../../../../lib/resourceUtil/organization";
import generalNotification from "../../../../lib/notifications/general";
import EnrichmentForm from "../../../../components/people/enrichmentForm";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const EnrichmentInfo = ({ auth, online, openToastr, onCloseModal, dataToSubmit, updatePerson }) => {
  const [submitting, setSubmitting] = useState(false);

  const callback = (values) => (dataToSubmit.enrichment_info = values);

  const onSubmitForm = () => {
    if (!online) return;

    setSubmitting(true);
    const data = {
      ...(dataToSubmit.attributes || {}),
      ...(dataToSubmit.enrichment_info || {})
    };
    data.id = Object.keys(dataToSubmit.personResponse.person)[0];
    dispatchOtherReplay(onSubmitForm);
    updatePerson(data).then((response) => {
      setSubmitting(false);
      if (response.person) {
        dataToSubmit.personResponse = { ...dataToSubmit.personResponse, ...response };
        openToastr(
          generalNotification({
            resource: "people",
            notificationText: `${singular(orgVocab(auth).contacts)} updated sucessfully`
          })
        );
        onCloseModal();
      }
    });
  };

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Enrichment Data Points</div>
        <div
          tabIndex="0"
          role="button"
          onClick={onCloseModal}
          className="close-button"
          onKeyUp={(e) => isEnterKeyEvent(e) && onCloseModal()}
        />
      </header>

      <div className="progress-nav-wrapper is-small">
        <div className="progress-nav done">
          <div className="progress-nav-status">1</div>
          <div className="progress-nav-name">Add person data</div>
        </div>
        <div className="progress-nav done">
          <div className="progress-nav-status">2</div>
          <div className="progress-nav-name">Add attributes</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">3</div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
      </div>

      <EnrichmentForm callback={callback} />

      <footer className="relay-modal-footer">
        <button type="button" disabled={submitting} onClick={onCloseModal} className="button is-outlined">
          Cancel
        </button>
        <button type="submit" onClick={onSubmitForm} className="button is-link" disabled={submitting || !online}>
          Enrich Data
        </button>
      </footer>
    </>
  );
};

EnrichmentInfo.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  updatePerson: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  updatePerson
})(EnrichmentInfo);
