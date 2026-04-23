import PropTypes from "prop-types";
import { useRef } from "react";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";

import getModel from "../../../../config/modelMap";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import { dispatchOtherReplay } from "../../../../lib/object";
import SiteWidgetsSearch from "../../../siteWidgets/siteWidgetsSearch";
import addSiteWidgetsToTeam from "../../../../actions/teams/addSiteWidgetsToTeam";
import addSiteWidgetsToMember from "../../../../actions/members/addSiteWidgetsToMember";

const AddModal = ({
  auth,
  online,
  closeModal,
  assignable,
  afterAssign,
  assignableType,
  addSiteWidgetsToTeam,
  addSiteWidgetsToMember
}) => {
  const siteWidgetSearchParams = useRef({
    name: "",
    assignable_id: assignable.id,
    type: "for_assignables_search",
    assignable_type: getModel(assignableType)
  });

  const validate = (values) => {
    const errors = {};
    if (!values.site_widget_ids?.length) {
      errors.site_widget_ids = "Required";
    }
    return errors;
  };

  const submit = (values) => {
    let action;
    if (assignableType === "team") action = addSiteWidgetsToTeam;
    if (assignableType === "member") action = addSiteWidgetsToMember;
    const data = {
      id: assignable.id,
      site_widget_ids: values.site_widget_ids.map((obj) => obj.value)
    };
    dispatchOtherReplay(action, data);

    action(data).then((response) => {
      afterAssign(response);
      closeModal();
    });
  };

  return (
    <Form
      onSubmit={submit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Assign chat widget</div>
            <div className="close-button" onClick={closeModal} />
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <div className="input-group">
              <label className="input-label">
                <div className="label-text">Select widget</div>
              </label>
              <Field
                multi
                usePortal
                clearable
                searchable
                auth={auth}
                cacheOptions
                online={online}
                name="site_widget_ids"
                className="select-option"
                component={SiteWidgetsSearch}
                params={siteWidgetSearchParams.current}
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

AddModal.propTypes = {
  online: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  afterAssign: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  addSiteWidgetsToTeam: PropTypes.func.isRequired,
  assignable: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { addSiteWidgetsToTeam, addSiteWidgetsToMember })(AddModal);
