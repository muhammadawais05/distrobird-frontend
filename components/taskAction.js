import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "./image";
import SuspenseComponent from "./suspense";
import { updateTasks } from "../actions/tasks";
import { isEnterKeyEvent } from "../lib/object";
import taskImage from "../public/images/task.svg";
import LineSkeleton from "./skeletons/common/line";

const TaskAction = ({ auth, updateTasks }) => {
  const openTaskSlideOut = () =>
    updateTasks({
      showTaskIndex: true,
      showCreateModal: false,
      taskFormDefaultData: {},
      createOrDuplicate: "create"
    });

  return (
    <SuspenseComponent
      auth={auth}
      skeleton={() => <LineSkeleton height={25} width={40} />}
      component={() => (
        <Image
          alt="task icon"
          src={taskImage}
          className="header-icon"
          onClick={openTaskSlideOut}
          onKeyUp={(e) => isEnterKeyEvent(e) && openTaskSlideOut()}
        />
      )}
    />
  );
};

TaskAction.propTypes = {
  updateTasks: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateTasks })(TaskAction);
