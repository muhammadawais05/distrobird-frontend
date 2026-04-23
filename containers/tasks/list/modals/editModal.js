import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useEffect, useCallback, useRef, useState } from "react";

import Fields from "./fields";
import { parse422Errors, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../lib/object";
import {
  validate,
  TASK_PRIORITY,
  MAIN_TASK_TYPE,
  buildSubmitData,
  TASK_FORM_COLLECTION,
  handlePersonResponse,
  NOTIFICATION_PREFERENCES
} from "../../../../lib/resourceUtil/task";
import getPath from "../../../../config/url";
import { updateTask } from "../../../../actions/tasks";
import { showMember } from "../../../../actions/members";
import { FORM_WITH_VALUES } from "../../../../config/form";
import showPerson from "../../../../actions/people/showPerson";

const TaskEditModal = ({
  task,
  auth,
  online,
  afterEdit,
  updateTask,
  showMember,
  showPerson,
  onCloseEditModal,
  compareTaskByHeader
}) => {
  const finalForm = useRef();

  const [error, setError] = useState(null);

  const [formInitialValues] = useState(() => {
    const initialValues = {};
    initialValues.note = task.attributes.note;
    initialValues.title = task.attributes.title;
    initialValues.priority = TASK_PRIORITY[task.attributes.priority];
    initialValues.task_type = MAIN_TASK_TYPE[task.attributes.task_type];
    initialValues.notification_preference = NOTIFICATION_PREFERENCES[task.attributes.notification_preference];
    task.attributes.notification_channels.forEach((item) => {
      initialValues[item] = item;
    });
    initialValues.due_date_time = new Date(task.attributes.due_date_time_raw);

    return initialValues;
  });

  const fetchMember = useCallback(() => {
    if (!online) return;

    const url = stringifyUrlAndParams(
      getPath("showMemberPath", {
        organization_id: auth.organization.id,
        id: task.attributes.assignee_id
      }).as,
      { type: "for_tasks" }
    );

    showMember(url)
      .then((response) => {
        const assignee = Object.values(response.member)[0];
        finalForm.current.change("assignee_id", {
          value: assignee.id,
          label: assignee.attributes.name
        });
      })
      .catch((err) => {
        return err;
      });
  }, [online, task?.attributes?.assignee_id, auth.organization.id, showMember]);

  const fetchPerson = useCallback(() => {
    showPerson({ id: task.attributes.person_id })
      .then((response) => {
        finalForm.current.change("person_id", handlePersonResponse(response));
      })
      .catch((err) => {
        return err;
      });
  }, [task.attributes.person_id, showPerson]);

  useEffect(() => {
    if (!online) return;

    const { values } = finalForm.current.getState();
    if (!values.assignee_id) fetchMember();
    if (task.attributes.person_id && !values.person_id) fetchPerson();
  }, [online, fetchMember, fetchPerson, task.attributes.person_id]);

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const data = { ...buildSubmitData(values), id: task.id, snooze: false };

    return updateTask(data)
      .then((response) => {
        compareTaskByHeader(response, "edit");
        afterEdit();
      })
      .catch((err) => parse422Errors(err, setError, TASK_FORM_COLLECTION));
  };

  return (
    <div>
      <Form
        onSubmit={onSubmit}
        validate={validate}
        subscription={FORM_WITH_VALUES}
        initialValues={formInitialValues}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <form onSubmit={handleSubmit}>
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Edit Task</div>
                <div className="close-button" onClick={onCloseEditModal} />
              </header>
              <Fields single auth={auth} error={error} online={online} values={values} />
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseEditModal} className="button is-outlined">
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                  disabled={!online || submitting || hasValidationErrors}
                >
                  Edit Task
                </button>
              </footer>
            </form>
          );
        }}
      />
    </div>
  );
};

TaskEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  afterEdit: PropTypes.func.isRequired,
  updateTask: PropTypes.func.isRequired,
  showMember: PropTypes.func.isRequired,
  showPerson: PropTypes.func.isRequired,
  onCloseEditModal: PropTypes.func.isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

export default connect(null, { updateTask, showPerson, showMember })(TaskEditModal);
