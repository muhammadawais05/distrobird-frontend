import PropTypes from "prop-types";
import { useCallback } from "react";

import SmsTask from "./sms";
import TodoTask from "./todo";
import CallTask from "./calls";
import EmailTask from "./email";
import MeetingTask from "./meeting";
import SmsCampaignTask from "./campaigns/sms";
import getModel from "../../../config/modelMap";
import CallCampaignTask from "./campaigns/calls";
import EmailCampaignTask from "./campaigns/email";

const COMPONENTS = {
  sms: SmsTask,
  calls: CallTask,
  email: EmailTask,
  "to-do": TodoTask,
  meeting: MeetingTask,
  "smsRules::Rule": SmsTask,
  "callsRules::Rule": CallTask,
  "emailRules::Rule": EmailTask,
  "smsCampaigns::SequenceItem": SmsCampaignTask,
  "callsCampaigns::SequenceItem": CallCampaignTask,
  "emailCampaigns::SequenceItem": EmailCampaignTask
};

const TaskRow = ({
  auth,
  data,
  taskId,
  online,
  startTask,
  updatePrompt,
  openEditModal,
  toggleTaskIndex,
  markAsCompleted,
  openCreateModal,
  handleTaskDelete,
  compareTaskByHeader
}) => {
  const task = data.task[taskId];

  const onComplete = useCallback(() => {
    updatePrompt({
      open: true,
      headerText: "Complete task",
      disableWith: online ? undefined : "Yes",
      callback: () => markAsCompleted(task.id),
      message: "Proceed to mark task as completed?"
    });
  }, [markAsCompleted, online, task.id, updatePrompt]);

  const deleteTask = useCallback(() => {
    updatePrompt({
      open: true,
      headerText: "Delete task",
      disableWith: online ? undefined : "Yes",
      callback: () => handleTaskDelete(task.id),
      message: "Are you sure you want to delete task?"
    });
  }, [handleTaskDelete, online, task.id, updatePrompt]);

  const propsData = { auth, task, online };

  if (task.attributes.taskable_type === getModel("sequence_item")) {
    propsData.taskable = data.sequence_item[task.attributes.taskable_id];
    propsData.sequence = data.sequence[propsData.taskable.attributes.sequence_id];
  } else {
    propsData.startTask = startTask;
    propsData.channels = data.channel;
    propsData.deleteTask = deleteTask;
    propsData.onComplete = onComplete;
    propsData.openEditModal = openEditModal;
    propsData.toggleTaskIndex = toggleTaskIndex;
    propsData.openCreateModal = openCreateModal;
    propsData.compareTaskByHeader = compareTaskByHeader;
    propsData.person = data.person?.[task.attributes.person_id];
    propsData.clearbitData = data.clearbit_data?.[propsData.person?.attributes?.clearbit_data_id];
  }

  const Component =
    COMPONENTS[`${task.attributes.task_type}${task.attributes.taskable_type || ""}`] ||
    COMPONENTS[task.attributes.task_type];

  return <Component {...propsData} />;
};

TaskRow.propTypes = {
  online: PropTypes.bool.isRequired,
  taskId: PropTypes.string.isRequired,
  startTask: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  openEditModal: PropTypes.func.isRequired,
  openCreateModal: PropTypes.func.isRequired,
  markAsCompleted: PropTypes.func.isRequired,
  handleTaskDelete: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

export default TaskRow;
