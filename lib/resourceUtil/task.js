import dayjs from "dayjs";

import { getPersonDefaultInfo } from "./people";

// todo rename file to plural form
const MAIN_TASK_TYPE = {
  sms: { value: "sms", label: "SMS" },
  calls: { value: "calls", label: "Call" },
  "to-do": { value: "to-do", label: "To-do" },
  email: { value: "email", label: "Email" },
  meeting: { value: "meeting", label: "Meeting" }
};

const TASK_PRIORITY = {
  low: { value: "low", label: "Low" },
  medium: { value: "medium", label: "Medium" },
  urgent: { value: "urgent", label: "Urgent" }
};

const TASK_PRIORITY_OPTIONS = Object.values(TASK_PRIORITY);

const TASK_TYPE = Object.values(MAIN_TASK_TYPE);

const NOTIFICATION_PREFERENCES = {
  5: { value: 5, label: "5 minutes before" },
  15: { value: 15, label: "15 minutes before" },
  30: { value: 30, label: "30 minutes before" },
  60: { value: 60, label: "1 hour before" },
  120: { value: 120, label: "2 hours before" },
  1440: { value: 1440, label: "1 day before" },
  2880: { value: 2880, label: "2 days before" },
  10080: { value: 10080, label: "1 week before" }
};

const NOTIFICATION_PREFERENCES_OPTIONS = Object.values(NOTIFICATION_PREFERENCES);

const TASK_TYPE_TABS = {
  all: { value: "all", label: "All" },
  ...MAIN_TASK_TYPE
};

const TASK_DATE_STATUS_FILTER_TABS = {
  past_due: {
    data_tab: 1,
    value: "past_due",
    label: "Past Due",
    column: "due_date_time"
  },
  today: {
    data_tab: 2,
    value: "today",
    label: "Due today",
    column: "due_date_time"
  },
  tomorrow: {
    data_tab: 3,
    value: "tomorrow",
    label: "Due tomorrow",
    column: "due_date_time"
  },
  this_week: {
    data_tab: 3,
    value: "this_week",
    label: "Due this week",
    column: "due_date_time"
  },
  next_week: {
    data_tab: 4,
    value: "next_week",
    label: "Due next week",
    column: "due_date_time"
  },
  anytime: {
    data_tab: 5,
    value: "anytime",
    label: "Any time",
    column: "due_date_time"
  },
  completed: {
    data_tab: 6,
    column: "status",
    value: "completed",
    label: "Completed"
  }
};

const SNOOZE_TIME_LIST = [
  { value: "15", label: "15 minutes", type: "snooze" },
  { value: "30", label: "30 minutes", type: "snooze" },
  { value: "60", label: "1 hour", type: "snooze" },
  { value: "120", label: "2 hours", type: "snooze" },
  { value: "1440", label: "1 day", type: "snooze" },
  { value: "2880", label: "2 days", type: "snooze" },
  { value: "10080", label: "1 week", type: "snooze" },
  { value: "custom", label: "Custom Date and Time", type: "custom" }
];

const TASK_FORM_COLLECTION = {
  persons_id: "People",
  assignee_id: "Assignee",
  due_date_time: "Due Date"
};

const validate = (values) => {
  const errors = {};

  if (!values.title) {
    errors.title = "Title is required";
  }

  if (!values.priority) {
    errors.priority = "Task Priority is required!";
  }

  if (!values.task_type) {
    errors.task_type = "Task Type is required!";
  }

  if (!values.assignee_id) {
    errors.assignee_id = "Assignee is required!";
  }

  if (!values.due_date_time || (Array.isArray(values.due_date_time) && !values.due_date_time.length)) {
    errors.due_date_time = "Date is required!";
  }

  if (!values.notification_preference) {
    errors.notification_preference = "Notification preference is required!";
  }

  if (!values.person_id && !values.people_ids?.length && ["email", "sms", "calls"].includes(values.task_type?.value)) {
    errors.person_id = "Person is required";
    errors.people_ids = "Person is required";
  }

  return errors;
};

const handleNotificationChannels = (data) => {
  const notificationChannels = [];
  const notificationOptions = ["sms", "email", "app"];

  notificationOptions.forEach((item) => {
    if (data[item] === true || data[item] === item) notificationChannels.push(item);
  });

  return notificationChannels;
};

// NOTE: using ?. as createTask in rules needs this
const buildSubmitData = (values) => {
  // When user does not edit the due_date_time it is not an array.
  // This check ensure that the right one is sent to the backend.
  const dueDateTime = Array.isArray(values.due_date_time) ? values.due_date_time[0] : values.due_date_time;

  return {
    note: values.note,
    title: values.title,
    priority: values.priority?.value,
    task_type: values.task_type?.value,
    assignee_id: values.assignee_id?.value,
    notification_channels: handleNotificationChannels(values),
    due_date_time: dayjs(dueDateTime).format("YYYY-MM-DD HH:mm"),
    notification_preference: values.notification_preference?.value
  };
};

const handlePersonResponse = (response) => {
  const person = Object.values(response.person)[0];
  const defaultChannels = person.attributes.default_channel_ids.map((id) => response.channel[id]);
  const info = getPersonDefaultInfo(person, defaultChannels);
  return {
    value: person.id,
    label: `${info.name ? `${info.name} ` : ""}${info.email || info.phone_number}`
  };
};

export {
  validate,
  TASK_TYPE,
  TASK_PRIORITY,
  TASK_TYPE_TABS,
  MAIN_TASK_TYPE,
  buildSubmitData,
  SNOOZE_TIME_LIST,
  handlePersonResponse,
  TASK_FORM_COLLECTION,
  TASK_PRIORITY_OPTIONS,
  NOTIFICATION_PREFERENCES,
  TASK_DATE_STATUS_FILTER_TABS,
  NOTIFICATION_PREFERENCES_OPTIONS
};
