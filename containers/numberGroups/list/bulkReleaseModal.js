import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";

import { Form, Field } from "react-final-form";
import DistroModal from "../../../components/modal";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import Checkbox from "../../../components/inputs/checkbox";
import destroyNumbers from "../../../actions/numberGroups/destroyNumbers";
import { dispatchOtherReplay, parse422Errors } from "../../../lib/object";

const NumberReleaseModal = ({ online, disabled, getCheckedIds, destroyNumbers, updateNumberGroupsState }) => {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(null);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  const updateErrorState = (value) => setError(value);

  const onSubmit = (values) => {
    if (!online) return;

    const ids = getCheckedIds();

    if (ids.length) {
      const data = { ids };
      if (values.delete_group) data.delete_group = values.delete_group;
      dispatchOtherReplay(onSubmit, values);
      destroyNumbers(data)
        .then((response) => {
          updateNumberGroupsState(response);
          onCloseModal();
        })
        .catch((err) => parse422Errors(err, updateErrorState));
    }
  };

  return (
    <>
      <div className="level-item">
        <button type="button" disabled={disabled} onClick={onOpenModal} className="button is-outlined is-rounded">
          Release Numbers
        </button>
      </div>

      <DistroModal
        open={open}
        closeModal={onCloseModal}
        options={{ blockScroll: false }}
        modalClass="confirmation-modal relay-modal"
      >
        <header className="relay-modal-header">
          <div className="relay-modal-header-text">Release number(s)</div>
          <div className="close-button" onClick={onCloseModal} />
        </header>
        <div className="relay-modal-body form-body">
          {error && <p className="error-toast">{error.detail}</p>}
          <p className="relay-modal-info">
            Released phone numbers will be returned to the carrier. All incoming messages & calls to these numbers will
            no longer be available to you or any member of your organization
          </p>
        </div>
        <Form
          onSubmit={onSubmit}
          subscription={FORM_SUBSCRIPTION}
          render={({ handleSubmit, submitting }) => (
            <form onSubmit={handleSubmit}>
              <footer className="relay-modal-footer">
                <div className="checkbox-group">
                  <Field
                    component={Checkbox}
                    id="delete-group"
                    name="delete_group"
                    label="Delete group"
                    labelclassname="checkbox-label"
                  />
                </div>
                <button type="button" disabled={submitting} onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <button type="submit" className="button is-danger" disabled={submitting || !online}>
                  Yes, Release Number
                </button>
              </footer>
            </form>
          )}
        />
      </DistroModal>
    </>
  );
};

NumberReleaseModal.propTypes = {
  online: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  destroyNumbers: PropTypes.func.isRequired,
  updateNumberGroupsState: PropTypes.func.isRequired
};

export default connect(null, { destroyNumbers })(NumberReleaseModal);
