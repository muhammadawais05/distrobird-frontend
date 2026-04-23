import { UPDATE_TASK_STATE } from "../../constants/task";

const updateTasks = (data) => async (dispatch) => {
  dispatch({ type: UPDATE_TASK_STATE, payload: data });
};

export default updateTasks;
