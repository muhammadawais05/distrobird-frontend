import dayjs from "dayjs";
import PropTypes from "prop-types";
import { Field } from "react-final-form";

import PeopleSearch from "../../../people/peopleSearch";
import MembersSearch from "../../../members/membersSearch";
import { checkMemberCan } from "../../../common/can/member";
import Checkbox from "../../../../components/inputs/checkbox";
import TextArea from "../../../../components/inputs/textarea";
import TextInput from "../../../../components/inputs/textInput";
import DatePicker from "../../../../components/inputs/datePicker";
import { ASSIGN_TASKS } from "../../../../config/ability/constants";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import { TASK_TYPE, TASK_PRIORITY_OPTIONS, NOTIFICATION_PREFERENCES_OPTIONS } from "../../../../lib/resourceUtil/task";

const assigActions = [ASSIGN_TASKS];
const MEMBER_SEARCH_PARAMS = { type: "for_org_members" };
const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const Fields = ({ auth, error, values, single, online, disabled, showPerson }) => {
  const canAssign = checkMemberCan({ auth, actions: assigActions });

  const renderNotifyAt = () => {
    if (values.notification_preference?.value && values.due_date_time) {
      const date = Array.isArray(values.due_date_time) ? values.due_date_time[0] : values.due_date_time;

      return (
        <span className="input-desc-text">
          Notify at: &nbsp;
          {dayjs(date).subtract(values.notification_preference.value, "minute").format("MMMM D, YYYY - hh:mm A")}
        </span>
      );
    }

    return undefined;
  };

  return (
    <div className="relay-modal-body form-body">
      {error && <p className="error-toast">{error.detail}</p>}
      <div className="input-group">
        <label htmlFor="person-name" className="input-label for-contact-name">
          <div className="label-text">Title</div>
        </label>
        <Field name="title" disabled={disabled} component={TextInput} className="input-text" />
      </div>
      <div className="input-group">
        <div className="single-line">
          <div className="single-line-child">
            <label className="input-label" htmlFor="task-priority">
              <div className="label-text">Priority</div>
            </label>
            <Field
              name="priority"
              id="task-priority"
              disabled={disabled}
              component={SelectInput}
              className="select-option"
              options={TASK_PRIORITY_OPTIONS}
            />
          </div>
          <div className="single-line-child">
            <label className="input-label" htmlFor="task-type">
              <div className="label-text">Task Type</div>
            </label>
            <Field
              id="task-type"
              name="task_type"
              disabled={disabled}
              options={TASK_TYPE}
              component={SelectInput}
              className="select-option"
            />
          </div>
        </div>
      </div>
      {showPerson && (
        <div className="input-group">
          <label htmlFor="person-name" className="input-label for-contact-name">
            <div className="label-text">Person</div>
            {single && <span className="input-desc-text">Separate task will be created for each person</span>}
          </label>
          <Field
            searchable
            auth={auth}
            online={online}
            multi={!single}
            disabled={disabled}
            component={PeopleSearch}
            className="select-option"
            params={PEOPLE_SEARCH_PARAMS}
            name={single ? "person_id" : "people_ids"}
            placeholder={`Choose ${single ? "Person" : "People"}`}
            clearable={!["email", "sms", "call"].includes(values.task_type.value)}
          />
        </div>
      )}
      <div className="input-group">
        <label className="input-label" htmlFor="task-assigned-owner">
          <div className="label-text">Assigned To</div>
        </label>
        <Field
          searchable
          auth={auth}
          online={online}
          name="assignee_id"
          className="select-option"
          component={MembersSearch}
          params={MEMBER_SEARCH_PARAMS}
          disabled={disabled || canAssign}
          placeholder="Enter a team member"
        />
      </div>
      <div className="input-group">
        <div className="single-line">
          <div className="single-line-child">
            <label className="input-label" htmlFor="task-due-date">
              <div className="label-text">Due Date</div>
            </label>
            <div className="static-input-group">
              <div className="static-content left">Date</div>
              <Field
                withTime
                disabled={disabled}
                autoComplete={false}
                name="due_date_time"
                component={DatePicker}
                options={{ allowInput: true }}
                className="input-text static-left time-input"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="task-notification-preference">
          <div className="label-text">Notification Preference</div>
        </label>
        <Field
          disabled={disabled}
          component={SelectInput}
          className="select-option"
          name="notification_preference"
          id="task-notification-preference"
          options={NOTIFICATION_PREFERENCES_OPTIONS}
        />
        {renderNotifyAt()}
        <div className="input-sub-group">
          <label className="input-label" htmlFor="task-notification-channel">
            Receive notification
          </label>
          <div className="checkbox-group-wrapper">
            <div className="checkbox-group">
              <Field
                name="email"
                label="Via Email"
                disabled={disabled}
                className="checkbox"
                component={Checkbox}
                labelclassname="checkbox-label"
              />
            </div>
            <div className="checkbox-group">
              <Field
                name="sms"
                label="Via SMS"
                disabled={disabled}
                className="checkbox"
                component={Checkbox}
                labelclassname="checkbox-label"
              />
            </div>
            <div className="checkbox-group">
              <Field
                name="app"
                label="In-App"
                disabled={disabled}
                className="checkbox"
                component={Checkbox}
                labelclassname="checkbox-label"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="task-note">
          <div className="label-text">Note</div>
        </label>
        <Field
          type="text"
          name="note"
          id="task-note"
          disabled={disabled}
          component={TextArea}
          className="input-textarea"
        />
      </div>
    </div>
  );
};

Fields.defaultProps = {
  error: null,
  single: false,
  disabled: false,
  showPerson: true
};

Fields.propTypes = {
  single: PropTypes.bool,
  disabled: PropTypes.bool,
  showPerson: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  error: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Fields;
