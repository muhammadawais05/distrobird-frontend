import PropTypes from "prop-types";
import { Form, Field } from "react-final-form";

import { FORM_WITH_VALUES } from "../../config/form";
import SequenceSearch from "../sequences/sequenceSearch";

const SEARCH_PARAMS = { type: "for_like_name" };

const CreateModal = ({ auth, online, onSubmit, onCloseModal }) => {
  const validate = (values) => {
    const errors = {};

    if (!values.sequence_id) {
      errors.sequence_id = "Required";
    }

    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_WITH_VALUES}
      render={({ submitting, handleSubmit, form: { change }, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <section className="relay-modal-wrapper">
              <div className="create-group-modal relay-modal">
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Add People to Sequence</div>
                  <div className="close-button" onClick={onCloseModal}></div>
                </header>
                <div className="relay-modal-body form-body no-scroll">
                  <div className="input-group">
                    <label className="input-label">
                      <div className="label-text">Select sequence</div>
                    </label>
                    <Field
                      usePortal
                      creatable
                      clearable
                      searchable
                      auth={auth}
                      cacheOptions
                      online={online}
                      name="sequence_id"
                      params={SEARCH_PARAMS}
                      className="select-option"
                      component={SequenceSearch}
                      onChange={(value) => change("sequence_id", value)}
                    />
                  </div>
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onCloseModal} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!online || hasValidationErrors || submitting}
                    className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                  >
                    Add to Sequence
                  </button>
                </footer>
              </div>
            </section>
          </form>
        );
      }}
    />
  );
};

CreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CreateModal;
