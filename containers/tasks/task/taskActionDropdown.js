import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Field, Form } from "react-final-form";

import { updateTask } from "../../../actions/tasks";
import Dropdown from "../../../components/dropdowns/dropdown";
import DatePicker from "../../../components/inputs/datePicker";
import { SNOOZE_TIME_LIST } from "../../../lib/resourceUtil/task";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import SelectInput from "../../../components/inputs/selectInput/selectInput";

const TaskActions = ({
  auth,
  task,
  online,
  openToastr,
  deleteTask,
  updateTask,
  openEditModal,
  openCreateModal,
  compareTaskByHeader
}) => {
  const [showSnooze, setShowSnooze] = useState(false);

  const onSubmit = (values) => {
    if (!online) return undefined;

    if (values.snoozeOption) {
      const data = { snooze: true, id: task.id };
      if (values.snoozeOption.type === "custom") {
        data.due_date_time = dayjs(values.custom_date[0]).format("YYYY-MM-DD HH:mm");
      } else {
        data.due_date_time = dayjs(task.attributes.due_date_time_raw)
          .add(values.snoozeOption.value, "minute")
          .format("YYYY-MM-DD HH:mm");
      }

      return updateTask(data)
        .then((response) => {
          if (response) {
            compareTaskByHeader(response, "edit");
            openToastr(
              generalNotification({
                resource: "tasks",
                notificationText: "Task snoozed successfully"
              })
            );
            setShowSnooze(false);
          }
        })
        .catch((error) => {
          return error;
        });
    }

    return setShowSnooze(false);
  };

  const renderSnooze = () => {
    if (!showSnooze) return "";

    return (
      <div style={{ left: "-184px" }} className="lg-filter-options dropdown-menu is-opened">
        <div className="dropdown-content">
          <Form
            onSubmit={onSubmit}
            render={({ handleSubmit, values, submitting }) => (
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <Field
                    id="snooze-option"
                    name="snoozeOption"
                    component={SelectInput}
                    className="select-option"
                    options={SNOOZE_TIME_LIST}
                    placeholder="Select a snooze option"
                  />
                </div>
                {values.snoozeOption && values.snoozeOption.value === "custom" ? (
                  <div className="input-group">
                    <div className="static-input-group">
                      <Field
                        withTime
                        name="custom_date"
                        component={DatePicker}
                        style={{ display: "none" }}
                        className="input-text static-left time-input"
                        options={{
                          inline: true,
                          minDate: new Date(task.attributes.due_date_time_raw)
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  ""
                )}
                <div className="dropdown-item tail">
                  <div className="level">
                    <div className="level-left">
                      <div className="level-item" style={{ marginLeft: "0" }}>
                        <button type="submit" disabled={submitting} className="button is-small is-outlined">
                          Done
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            )}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="dropdown-content">
      <a
        className="dropdown-item"
        onClick={() => {
          setShowSnooze(false);
          openCreateModal(task.id);
        }}
      >
        Clone
      </a>
      {auth.member.attributes.id === task.attributes.member_id && task.attributes.status === "incomplete" && (
        <a
          className="dropdown-item"
          onClick={() => {
            setShowSnooze(false);
            openEditModal(task.id);
          }}
        >
          Edit
        </a>
      )}
      {auth.member.attributes.id === task.attributes.member_id && task.attributes.status === "incomplete" && (
        <a className="dropdown-item">
          <span className="dropdown-trigger" onClick={() => setShowSnooze(true)}>
            Snooze
          </span>
          {renderSnooze()}
        </a>
      )}
      {auth.member.attributes.id === task.attributes.member_id && task.attributes.status === "incomplete" && (
        <a
          className="dropdown-item"
          onClick={() => {
            setShowSnooze(false);
            deleteTask();
          }}
        >
          Delete
        </a>
      )}
    </div>
  );
};

TaskActions.propTypes = {
  online: PropTypes.bool.isRequired,
  updateTask: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  openEditModal: PropTypes.func.isRequired,
  openCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

const ConnectedTaskActions = connect(null, { updateTask, openToastr })(TaskActions);

const TaskActionDropdown = ({
  auth,
  task,
  online,
  deleteTask,
  openEditModal,
  openCreateModal,
  compareTaskByHeader
}) => {
  return (
    <div className="dropdown">
      <Dropdown
        closeOnOutsideClick
        Trigger={({ onClick }) => (
          <a onClick={onClick} className="is-black dropdown-trigger">
            <span>Actions</span>
            <span className="icon">
              <i className="fas fa-angle-down" />
            </span>
          </a>
        )}
        Child={() => (
          <ConnectedTaskActions
            auth={auth}
            task={task}
            online={online}
            deleteTask={deleteTask}
            openEditModal={openEditModal}
            openCreateModal={openCreateModal}
            compareTaskByHeader={compareTaskByHeader}
          />
        )}
        contentWrapperClassName="task-card-options dropdown-menu is-opened"
      />
    </div>
  );
};

TaskActionDropdown.propTypes = {
  online: PropTypes.bool.isRequired,
  deleteTask: PropTypes.func.isRequired,
  openEditModal: PropTypes.func.isRequired,
  openCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

export default TaskActionDropdown;
