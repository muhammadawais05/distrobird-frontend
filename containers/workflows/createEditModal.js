import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useEffect, useCallback } from "react";

import WorkflowFields from "./fields";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { createRule, updateRule } from "../../actions/rules";
import RuleFilter from "../../components/queryBuilder/ruleFilter";
import { validateRuleForm } from "../../lib/resourceUtil/workflows";
import { dispatchOtherReplay, parse422Errors } from "../../lib/object";

const CreateEditModal = ({
  auth,
  rule,
  blobs,
  online,
  params,
  canEdit,
  loading,
  ruleData,
  afterSave,
  createRule,
  updateRule,
  closeModal,
  mutateRule,
  showRunMode,
  initialRules,
  resourceEventParams
}) => {
  const [error, setError] = useState(null);
  const [initialValues, setInitialValues] = useState(undefined);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const [rules, setRules] = useState();
  const [isValid, setIsValid] = useState(false);

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = { ...params, ...values, rules };
      if (rule) data.id = rule.id;

      return (rule ? updateRule : createRule)(data)
        .then((res) => {
          afterSave(res);
          closeModal();
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [afterSave, auth.organization?.id, closeModal, createRule, online, params, rule, rules, updateRule]
  );

  useEffect(() => {
    if (!loading && !initialValues) {
      const data = rule
        ? {
            name: rule.attributes.name,
            run_mode: rule.attributes.run_mode,
            description: rule.attributes.description
          }
        : {};
      setInitialValues(data);
    }
  }, [initialValues, loading, rule]);

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Create Rule</div>
        <div className="close-button" onClick={closeModal} />
      </header>

      <Form
        onSubmit={onSubmit}
        validate={validateRuleForm}
        initialValues={initialValues}
        subscription={FORM_SUBSCRIPTION}
        render={({ handleSubmit, submitting, form, hasValidationErrors }) => {
          return (
            <>
              <div className="create-rule-body">
                <div className="rule-setup-wrapper form-body">
                  <div className="rule-setup-inner">
                    <WorkflowFields
                      auth={auth}
                      form={form}
                      rule={rule}
                      online={online}
                      loading={loading}
                      showRunMode={showRunMode}
                      isAsyncValidatingName={isAsyncValidatingName}
                      setIsAsyncValidatingName={setIsAsyncValidatingName}
                    />
                  </div>
                </div>
                <div className="rule-builder-wrapper">
                  <RuleFilter
                    auth={auth}
                    blobs={blobs}
                    rules={rules}
                    online={online}
                    busy={submitting}
                    canEdit={canEdit}
                    loading={loading}
                    setRules={setRules}
                    ruleData={ruleData}
                    mutateRule={mutateRule}
                    setIsValid={setIsValid}
                    initialRules={initialRules}
                    resourceEventParams={resourceEventParams}
                  />
                </div>
              </div>
              <form onSubmit={handleSubmit}>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={closeModal} disabled={submitting} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="button is-modal is-dark"
                    disabled={!isValid || loading || submitting || hasValidationErrors || isAsyncValidatingName}
                  >
                    Save
                  </button>
                </footer>
              </form>
            </>
          );
        }}
      />
    </>
  );
};

CreateEditModal.defaultProps = {
  params: {},
  rule: undefined,
  blobs: undefined,
  showRunMode: true,
  ruleData: undefined,
  initialRules: undefined
};

CreateEditModal.propTypes = {
  showRunMode: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  rule: PropTypes.instanceOf(Object),
  blobs: PropTypes.instanceOf(Object),
  params: PropTypes.instanceOf(Object),
  afterSave: PropTypes.func.isRequired,
  mutateRule: PropTypes.func.isRequired,
  createRule: PropTypes.func.isRequired,
  updateRule: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  ruleData: PropTypes.instanceOf(Object),
  initialRules: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired,
  resourceEventParams: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createRule, updateRule })(CreateEditModal);
