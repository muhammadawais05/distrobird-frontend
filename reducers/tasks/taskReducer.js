import { INITIAL_STATE, CLEAR_TASK_STATE, UPDATE_TASK_STATE } from "../../constants/task";

const taskReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case UPDATE_TASK_STATE:
      return { ...state, ...action.payload };
    case CLEAR_TASK_STATE:
      return INITIAL_STATE;
    default:
      return state;
  }
};

export default taskReducer;
