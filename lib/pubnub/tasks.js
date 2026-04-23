import { updateTasks } from "../../actions/tasks";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { addPubnubCallback } from "../../actions/pubNub/updatePubnubCallbacks";

const handleTasks = ({ action, payload }, channel) => {
  if (action === "upcoming-notification") {
    window[DISTROBIRD_REDUX_STORE].dispatch(updateTasks({ pubNubTaskData: payload.task }));
  }

  if (action === "task-updated") {
    window[DISTROBIRD_REDUX_STORE].dispatch(addPubnubCallback("message", `${channel}-${action}`, payload));
  }
};

export default handleTasks;
