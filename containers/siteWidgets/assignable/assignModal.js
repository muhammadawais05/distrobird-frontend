import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback } from "react";
import { Form, Field } from "react-final-form";

import { FORM_SUBSCRIPTION } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import AssignablesSearch from "../../assignable/assignablesSearch";
import updateSiteWidgetAssignable from "../../../actions/siteWidgets/updateSiteWidgetAssignable";

const AssignModal = ({ auth, online, siteWidget, closeModal, afterAssign, updateSiteWidgetAssignable }) => {
  const validate = useCallback((values) => {
    const errors = {};
    if (!values.assignable) {
      errors.assignable = "Required";
    }
    return errors;
  }, []);

  const submit = useCallback(
    ({ assignable }) => {
      const [assignable_type, assignable_id] = assignable.value.split("-");
      const data = {
        assignable_id,
        assignable_type,
        id: siteWidget.id
      };
      dispatchOtherReplay(updateSiteWidgetAssignable, data);

      updateSiteWidgetAssignable(data).then((response) => {
        afterAssign(response);
        closeModal();
      });
    },
    [afterAssign, closeModal, siteWidget.id, updateSiteWidgetAssignable]
  );

  return (
    <Form
      onSubmit={submit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Assign site widget</div>
            <div className="close-button" onClick={closeModal} />
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <div className="input-group">
              <label className="input-label">
                <div className="label-text">Select Team/Team member</div>
              </label>
              <Field
                clearable
                searchable
                auth={auth}
                cacheOptions
                online={online}
                name="assignable"
                className="select-option"
                component={AssignablesSearch}
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={closeModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" className="button is-link" disabled={submitting || hasValidationErrors}>
              Assign
            </button>
          </footer>
        </form>
      )}
    />
  );
};

AssignModal.propTypes = {
  online: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  afterAssign: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  siteWidget: PropTypes.instanceOf(Object).isRequired,
  updateSiteWidgetAssignable: PropTypes.func.isRequired
};

export default connect(null, { updateSiteWidgetAssignable })(AssignModal);
