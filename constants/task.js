const INITIAL_STATE = {
  pubNubTaskData: {},
  showTaskIndex: false,
  showCreateModal: false,
  showStartTaskModal: false,
  taskFormDefaultData: {},
  createOrDuplicate: "create"
};

const CLEAR_TASK_STATE = "CLEAR_TASK_STATE";
const UPDATE_TASK_STATE = "UPDATE_TASK_STATE";

export { INITIAL_STATE, CLEAR_TASK_STATE, UPDATE_TASK_STATE };
