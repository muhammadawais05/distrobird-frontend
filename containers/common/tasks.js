import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";
import { useEffect, useCallback } from "react";

import TaskIndexPage from "../tasks/list";
import { clearTasks } from "../../actions/tasks";
import useMouseTrap from "../../components/hooks/useMouseTrap";
import updateGlobalSlideOut from "../../actions/slideOuts/updateGlobalSlideOut";

const mouseTrapKeys = ["t+s"];

const TaskIndex = ({ auth, online, showTaskIndex }) => {
  const dispatch = useDispatch();

  const closeTaskSlideOut = useCallback(() => {
    dispatch(clearTasks());
    dispatch(updateGlobalSlideOut({ status: false }));
  }, [dispatch]);

  const slideoutChildren = useCallback(
    () => <TaskIndexPage auth={auth} online={online} toggleTaskIndex={closeTaskSlideOut} />,
    [auth, closeTaskSlideOut, online]
  );

  const openTaskSlideOut = useCallback(() => {
    dispatch(updateGlobalSlideOut({ status: true, extraClasses: ["tasks"], children: slideoutChildren }));
  }, [slideoutChildren, dispatch]);

  useMouseTrap({ trigger: mouseTrapKeys, callback: openTaskSlideOut });

  useEffect(() => {
    if (showTaskIndex) openTaskSlideOut();
  }, [showTaskIndex, openTaskSlideOut]);

  return null;
};

const mapStateToProps = ({ task: { showTaskIndex } }) => ({
  showTaskIndex
});

TaskIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  showTaskIndex: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(mapStateToProps)(TaskIndex);
