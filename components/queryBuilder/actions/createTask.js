import PropTypes from "prop-types";
import { Form, FormSpy } from "react-final-form";
import { useMemo, useState, useCallback } from "react";

import {
  validate,
  TASK_PRIORITY,
  MAIN_TASK_TYPE,
  buildSubmitData,
  NOTIFICATION_PREFERENCES
} from "../../../lib/resourceUtil/task";
import { doNothing } from "../../../lib/object";
import { FORM_WITH_VALUES } from "../../../config/form";
import Fields from "../../../containers/tasks/list/modals/fields";

const CreateTask = ({ auth, online, onChange, value, ruleData }) => {
  const isCompleted = useMemo(() => {
    if (ruleData.rule) return Object.values(ruleData.rule)[0].attributes.is_completed;

    return false;
  }, [ruleData.rule]);

  const [initialValues] = useState(() => {
    const obj = {};
    if (value?.note) obj.note = value.note;
    if (value?.title) obj.title = value.title;
    if (value?.priority) obj.priority = TASK_PRIORITY[value.priority];
    if (value?.task_type) obj.task_type = MAIN_TASK_TYPE[value.task_type];
    if (value?.notification_preference)
      obj.notification_preference = NOTIFICATION_PREFERENCES[value.notification_preference];
    if (value?.notification_channels)
      value.notification_channels.forEach((item) => {
        obj[item] = item;
      });
    if (value?.due_date_time) obj.due_date_time = new Date(value.due_date_time);
    if (value?.assignee_id) {
      const assignee = ruleData.member?.[value.assignee_id];
      if (assignee)
        obj.assignee_id = {
          value: assignee.id,
          label: assignee.attributes.name
        };
    }
    return obj;
  });

  const onFormChange = useCallback(
    ({ values, hasValidationErrors }) => onChange(buildSubmitData(values), !hasValidationErrors),
    [onChange]
  );

  return (
    <Form
      validate={validate}
      onSubmit={doNothing}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ values, handleSubmit }) => {
        return (
          <form onSubmit={handleSubmit}>
            <Fields
              auth={auth}
              error={null}
              online={online}
              values={values}
              showPerson={false}
              disabled={isCompleted}
            />
            <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />
          </form>
        );
      }}
    />
  );
};

CreateTask.defaultProps = {
  value: undefined
};

CreateTask.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  ruleData: PropTypes.instanceOf(Object).isRequired
};

export default CreateTask;
