import { CLEAR_TASK_STATE } from "../../constants/task";

const updateTasks = () => async dispatch => {
  dispatch({ type: CLEAR_TASK_STATE });
};

export default updateTasks;
