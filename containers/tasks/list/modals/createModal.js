import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useEffect, useCallback, useRef } from "react";

import Fields from "./fields";
import {
  validate,
  TASK_PRIORITY,
  MAIN_TASK_TYPE,
  buildSubmitData,
  handlePersonResponse,
  TASK_FORM_COLLECTION,
  NOTIFICATION_PREFERENCES,
  NOTIFICATION_PREFERENCES_OPTIONS
} from "../../../../lib/resourceUtil/task";
import { createTask } from "../../../../actions/tasks";
import { FORM_WITH_VALUES } from "../../../../config/form";
import showPerson from "../../../../actions/people/showPerson";
import generalNotification from "../../../../lib/notifications/general";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import { doNothing, parse422Errors, dispatchOtherReplay } from "../../../../lib/object";

const TaskCreateModal = ({
  task,
  auth,
  online,
  openToastr,
  showPerson,
  createTask,
  afterCreate,
  onCloseModal,
  createOrDuplicate,
  compareTaskByHeader,
  taskFormDefaultData
}) => {
  const finalForm = useRef();

  const [error, setError] = useState(null);

  const [formInitialValues] = useState(() => {
    const initialValues = {};

    if (createOrDuplicate === "duplicate") {
      initialValues.note = task.attributes.note;
      initialValues.due_date_time = task.attributes.due_date_time;
      initialValues.priority = TASK_PRIORITY[task.attributes.priority];
      initialValues.task_type = MAIN_TASK_TYPE[task.attributes.task_type];
      initialValues.notification_preference = NOTIFICATION_PREFERENCES[task.attributes.notification_preference];
      task.attributes.notification_channels.forEach((item) => {
        initialValues[item] = item;
      });
    } else {
      const taskFormDefaultDataFields = Object.keys(taskFormDefaultData);
      if (taskFormDefaultDataFields.length) {
        Object.keys(taskFormDefaultData).forEach((field) => {
          initialValues[field] = taskFormDefaultData[field];
        });
      }
      [initialValues.notification_preference] = NOTIFICATION_PREFERENCES_OPTIONS;
      initialValues.priority = TASK_PRIORITY.low;
      initialValues.task_type = MAIN_TASK_TYPE.sms;
      // For setting default notification channels when creating task
      ["email", "app"].forEach((item) => {
        initialValues[item] = item;
      });
    }

    initialValues.assignee_id = {
      label: auth.member.attributes.name,
      value: auth.member.id
    };

    return initialValues;
  });

  const fetchPeople = useCallback(() => {
    showPerson({ id: task.attributes.person_id })
      .then((response) => {
        finalForm.current.change("people_ids", [handlePersonResponse(response)]);
      })
      .catch((err) => {
        return err;
      });
  }, [task?.attributes?.person_id, showPerson]);

  useEffect(() => {
    if (!online) return;

    if (createOrDuplicate === "duplicate") {
      const { values } = finalForm.current.getState();
      if (task.attributes.person_id && !values.people_ids) fetchPeople();
    }
  }, [
    online,
    fetchPeople,
    createOrDuplicate,
    task?.attributes?.person_id,
    // NOTE: Because if sign in modal re-auths user, we want this effect to rerun. For it to re-run on re-auth, we need something to change.
    auth.user.attributes.updated_at
  ]);

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const peopleIdsObj = {};
    (values.people_ids || []).forEach((channel) => {
      peopleIdsObj[channel.person_id] = true;
    });
    const data = {
      ...buildSubmitData(values),
      people_ids: Object.keys(peopleIdsObj)
    };

    return createTask(data)
      .then((response) => {
        compareTaskByHeader(response, "create");
        openToastr(
          generalNotification({
            resource: "tasks",
            notificationText: "Task created successfully"
          })
        );
        afterCreate();
      })
      .catch((err) => parse422Errors(err, setError, TASK_FORM_COLLECTION));
  };

  // For setting the selected option which will be visible on the modal to uppercase
  const modalTitle = createOrDuplicate.charAt(0).toUpperCase() + createOrDuplicate.slice(1);

  return (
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
              <div className="relay-modal-header-text">{modalTitle} Task</div>
              <div className="close-button" onClick={onCloseModal} />
            </header>
            <Fields auth={auth} error={error} online={online} values={values} />
            <footer className="relay-modal-footer">
              <button type="button" onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>
              <button
                type="submit"
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                disabled={!online || hasValidationErrors || submitting}
              >
                {modalTitle} Task
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

TaskCreateModal.defaultProps = {
  task: {},
  compareTaskByHeader: doNothing
};

TaskCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  task: PropTypes.instanceOf(Object),
  compareTaskByHeader: PropTypes.func,
  showPerson: PropTypes.func.isRequired,
  createTask: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  afterCreate: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createOrDuplicate: PropTypes.string.isRequired,
  taskFormDefaultData: PropTypes.objectOf(PropTypes.any).isRequired
};

export default connect(null, {
  openToastr,
  createTask,
  showPerson
})(TaskCreateModal);
