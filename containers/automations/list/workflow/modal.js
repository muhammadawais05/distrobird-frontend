import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { Form } from "react-final-form";
import { useState, useRef } from "react";

import getPath from "../../../../config/url";
import WorkflowFields from "../../../workflows/fields";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import { createRule, updateRule } from "../../../../actions/rules";
import generalNotification from "../../../../lib/notifications/general";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, parse422Errors } from "../../../../lib/object";
import { defaultRunOption, validateRuleForm } from "../../../../lib/resourceUtil/workflows";

const WorkflowModal = ({ auth, rule, online, afterSave, openToastr, updateRule, createRule, closeModal }) => {
  const router = useRouter();

  const initialValues = useRef({
    name: rule?.attributes?.name,
    description: rule?.attributes?.description,
    run_mode: rule ? rule.attributes.run_mode : defaultRunOption
  });

  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const onSubmit = (values) => {
    if (!online || !auth.organization?.id) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const data = { ...values };
    if (rule) data.id = rule.id;

    return (rule ? updateRule : createRule)(data)
      .then((res) => {
        if (rule) afterSave(res);
        else if (res) {
          const path = getPath("showWorkflowPath", {
            id: Object.keys(res.rule)[0],
            organization_id: auth.organization.attributes.slug
          }).as;
          router.push(path);
        }
        closeModal();
        openToastr(
          generalNotification({
            resource: "WorkflowModal",
            notificationText: `Workflow ${rule ? "updated" : "created"} successfully.`
          })
        );
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validateRuleForm}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ handleSubmit, submitting, form, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <section className="relay-modal-wrapper">
              <div className="call-forwarding-modal relay-modal">
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">{rule ? "Edit" : "Create"} Workflow</div>
                  <div role="presentation" onClick={closeModal} className="close-button" />
                </header>
                <div className="relay-modal-body form-body no-scroll">
                  <WorkflowFields
                    auth={auth}
                    form={form}
                    rule={rule}
                    online={online}
                    showRunMode={!rule}
                    isAsyncValidatingName={isAsyncValidatingName}
                    setIsAsyncValidatingName={setIsAsyncValidatingName}
                  />
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={closeModal} disabled={submitting} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={submitting ? "button is-link is-loading-custom modal-btns" : "button is-link"}
                    disabled={submitting || isAsyncValidatingName || hasValidationErrors}
                  >
                    Save workflow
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

WorkflowModal.defaultProps = {
  rule: undefined,
  afterSave: undefined
};

WorkflowModal.propTypes = {
  afterSave: PropTypes.func,
  online: PropTypes.bool.isRequired,
  rule: PropTypes.instanceOf(Object),
  openToastr: PropTypes.func.isRequired,
  createRule: PropTypes.func.isRequired,
  updateRule: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, createRule, updateRule })(WorkflowModal);
