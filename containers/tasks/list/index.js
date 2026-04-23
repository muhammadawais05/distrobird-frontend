import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import {
  getTasks,
  startTask,
  updateTask,
  clearTasks,
  destroyTask,
  updateTasks,
  getTaskStats
} from "../../../actions/tasks";
import TaskRow from "../task/taskRow";
import TaskHeader from "./taskHeader";
import getPath from "../../../config/url";
import TaskEditModal from "./modals/editModal";
import TaskCreateModal from "./modals/createModal";
import EmptyState from "../../../components/empty";
import DistroModal from "../../../components/modal";
import { normalizeData } from "../../../lib/object";
import WithSWR from "../../../components/swr/withSWR";
import { sortByTaskDueDateTime } from "../../../lib/sorts";
import TaskSkeleton from "../../../components/skeletons/tasks";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import generalNotification from "../../../lib/notifications/general";
import TasksTable from "../../../components/infiniteLoader/tasksTable";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import usePubnubCallback from "../../../components/hooks/pubnub/usePubnubCallback";

const TaskIndexPage = ({
  auth,
  online,
  getTasks,
  startTask,
  openToastr,
  updateTask,
  clearTasks,
  updateTasks,
  destroyTask,
  getTaskStats,
  updatePrompt,
  toggleTaskIndex,
  showCreateModal,
  createOrDuplicate,
  taskFormDefaultData
}) => {
  const onTaskAdd = useRef();
  const editTaskId = useRef();
  const onTaskDelete = useRef();
  const clearSwrPages = useRef();
  const duplicateTaskId = useRef();
  const infiniteLoaderRef = useRef();
  const mutateTaskStatsData = useRef();

  const channelName = useMemo(() => auth.member?.attributes?.channel_name, [auth.member?.attributes?.channel_name]);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("tasksPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const statsBaseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("taskStatsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const [tabs, setTabs] = useState({
    task_type: "all",
    due_date_time: "anytime",
    member: {
      id: auth.member.attributes.id,
      name: auth.member.attributes.name
    }
  });
  const [showEditModal, setShowEditModal] = useState(false);

  const setActionCallbacks = useCallback((fns) => {
    onTaskAdd.current = fns.onAdd;
    onTaskDelete.current = fns.onDelete;
    clearSwrPages.current = fns.clearSwrPages;
  }, []);

  const setTaskStatsCallbacks = useCallback(({ mutateData }) => {
    mutateTaskStatsData.current = mutateData;
  }, []);

  const { data, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    params: tabs,
    resource: "task",
    fetcher: getTasks,
    setCallbacks: setActionCallbacks
  });

  const taskIds = useMemo(() => {
    if (!data?.task) return [];

    return Object.values(data.task)
      .sort(sortByTaskDueDateTime)
      .map(({ id }) => id);
  }, [data?.task]);

  const openCreateModal = useCallback(
    (id) => {
      duplicateTaskId.current = id;
      updateTasks({
        pubNubTaskData: {},
        showCreateModal: true,
        taskFormDefaultData: {},
        createOrDuplicate: id ? "duplicate" : "create"
      });
    },
    [updateTasks]
  );

  const closeCreateModal = useCallback(() => {
    duplicateTaskId.current = undefined;
    clearTasks();
  }, [clearTasks]);

  const openEditModal = useCallback((id) => {
    editTaskId.current = id;
    setShowEditModal(true);
  }, []);

  const closeEditModal = useCallback(() => {
    editTaskId.current = undefined;
    setShowEditModal(false);
  }, []);

  const handleTaskDelete = useCallback(
    (id) => {
      if (!online) return;

      destroyTask(id)
        .then((response) => {
          if (response.status === 204) {
            onTaskDelete.current(id);
            mutateTaskStatsData.current({}, true);
            updatePrompt({ open: false });
            openToastr(
              generalNotification({
                resource: "tasks",
                notificationText: "Task deleted successfully"
              })
            );
          }
        })
        .catch((error) => {
          return error;
        });
    },
    [destroyTask, online, openToastr, updatePrompt]
  );

  const setTaskSortingParams = useCallback(
    (value) => {
      const newData = { ...tabs };
      newData[value.columnName] = value.columnValue;
      clearSwrPages.current(baseUrl, newData);
      setTabs(newData);
    },
    [baseUrl, tabs]
  );

  const handleTaskCreateOrEdit = useCallback(
    (newData, type, isComparisonTrue, id) => {
      if (type === "create") {
        if (isComparisonTrue) {
          onTaskAdd.current(newData);
          infiniteLoaderRef.current.scrollToIndex(0);
        }
        closeCreateModal();
      } else if (type === "edit") {
        if (isComparisonTrue) {
          onTaskAdd.current(newData);
          closeEditModal();
        } else {
          setShowEditModal(false);
          onTaskDelete.current(id);
        }
      }
    },
    [closeCreateModal, closeEditModal]
  );

  const compareTaskByDueDateTime = useCallback((dueDateTimeStr, task) => {
    if (dueDateTimeStr === "anytime") return true;

    const now = dayjs();
    const dueDateTime = dayjs(task.attributes.due_date_time_raw);
    return (
      (dueDateTimeStr === "past_due" && now.isAfter(dueDateTime)) ||
      (dueDateTimeStr === "today" && now.isSame(dueDateTime, "day")) ||
      (dueDateTimeStr === "tomorrow" && now.add(1, "day").isSame(dueDateTime, "day")) ||
      (dueDateTimeStr === "this_week" && now.isSame(dueDateTime, "week")) ||
      (dueDateTimeStr === "next_week" && now.add(1, "week").isSame(dueDateTime, "week"))
    );
  }, []);

  const afterEditTask = useCallback(() => {
    mutateTaskStatsData.current({}, true);
    openToastr(
      generalNotification({
        resource: "tasks",
        notificationText: "Task updated successfully"
      })
    );
  }, [openToastr]);

  const compareTaskByHeader = useCallback(
    (response, type) => {
      const task = Object.values(response.task)[0];
      let isComparisonTrue = tabs.task_type === "all" || task.attributes.task_type === tabs.task_type;
      isComparisonTrue = isComparisonTrue && task.attributes.status !== "completed";
      isComparisonTrue =
        isComparisonTrue &&
        task.attributes.assignee_id === auth.member.attributes.id &&
        compareTaskByDueDateTime(tabs.due_date_time, task);
      handleTaskCreateOrEdit(response, type, isComparisonTrue, task.id);
    },
    [auth, tabs.task_type, tabs.due_date_time, handleTaskCreateOrEdit, compareTaskByDueDateTime]
  );

  const onTaskUpdated = useCallback(
    (payload) => {
      const { task } = normalizeData({ data: payload.task });
      if (data?.task?.[Object.keys(task)[0]]) {
        compareTaskByHeader({ task }, "edit");
        mutateTaskStatsData.current({}, true);
      }
    },
    [data, compareTaskByHeader]
  );

  usePubnubCallback({
    callback: onTaskUpdated,
    callbackKey: channelName ? `${channelName}-task-updated` : undefined
  });

  const markAsCompleted = useCallback(
    (id) => {
      if (!online) return;

      updateTask({ id, status: "completed" })
        .then((response) => {
          if (response) {
            compareTaskByHeader(response, "edit");
            mutateTaskStatsData.current({}, true);
            updatePrompt({ open: false });
            openToastr(
              generalNotification({
                resource: "tasks",
                notificationText: "Task completed successfully"
              })
            );
          }
        })
        .catch((error) => {
          return error;
        });
    },
    [online, updateTask, openToastr, compareTaskByHeader, updatePrompt]
  );

  const renderTaskRow = useCallback(
    (index) => {
      const taskId = taskIds[index];
      return (
        <TaskRow
          auth={auth}
          data={data}
          key={taskId}
          taskId={taskId}
          online={online}
          startTask={startTask}
          updatePrompt={updatePrompt}
          openEditModal={openEditModal}
          markAsCompleted={markAsCompleted}
          toggleTaskIndex={toggleTaskIndex}
          openCreateModal={openCreateModal}
          handleTaskDelete={handleTaskDelete}
          compareTaskByHeader={compareTaskByHeader}
        />
      );
    },
    [
      auth,
      data,
      online,
      taskIds,
      startTask,
      updatePrompt,
      openEditModal,
      markAsCompleted,
      openCreateModal,
      toggleTaskIndex,
      handleTaskDelete,
      compareTaskByHeader
    ]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="task" />, []);

  const renderSkeleton = useCallback((rows = 4) => <TaskSkeleton rows={rows} />, []);

  const renderTasks = useCallback(() => {
    return (
      <div
        className="slideout-body"
        style={{
          padding: isReachingEnd && !isLoadingMore && !taskIds.length ? "1.6rem 2.4rem" : "unset"
        }}
      >
        <section className="tasks-tab-wrapper is-opened no-bg small">
          <TasksTable
            loadMore={loadMore}
            contentIds={taskIds}
            loading={isLoadingMore}
            skeleton={renderSkeleton}
            isReachingEnd={isReachingEnd}
            loaderRef={infiniteLoaderRef}
            renderContentRow={renderTaskRow}
            toggleTaskIndex={toggleTaskIndex}
            noContentRenderer={renderEmptyState}
          />
        </section>
      </div>
    );
  }, [
    taskIds,
    loadMore,
    isReachingEnd,
    renderTaskRow,
    isLoadingMore,
    renderSkeleton,
    toggleTaskIndex,
    renderEmptyState
  ]);

  const renderCreateModal = useCallback(() => {
    return (
      <DistroModal open={showCreateModal} closeModal={closeCreateModal} modalClass="create-task-modal relay-modal">
        <TaskCreateModal
          auth={auth}
          tabs={tabs}
          online={online}
          onCloseModal={closeCreateModal}
          createOrDuplicate={createOrDuplicate}
          taskFormDefaultData={taskFormDefaultData}
          compareTaskByHeader={compareTaskByHeader}
          task={data?.task?.[duplicateTaskId.current]}
          afterCreate={() => mutateTaskStatsData.current({}, true)}
        />
      </DistroModal>
    );
  }, [
    tabs,
    auth,
    data,
    online,
    showCreateModal,
    closeCreateModal,
    createOrDuplicate,
    compareTaskByHeader,
    taskFormDefaultData
  ]);

  const renderTaskEditModal = useCallback(() => {
    return (
      <DistroModal open={showEditModal} closeModal={closeEditModal} modalClass="create-task-modal relay-modal">
        <TaskEditModal
          auth={auth}
          online={online}
          afterEdit={afterEditTask}
          onCloseEditModal={closeEditModal}
          task={data?.task?.[editTaskId.current]}
          compareTaskByHeader={compareTaskByHeader}
        />
      </DistroModal>
    );
  }, [auth, data, online, afterEditTask, showEditModal, closeEditModal, compareTaskByHeader]);

  return (
    <>
      {renderCreateModal()}
      {renderTaskEditModal()}
      <WithSWR
        auth={auth}
        online={online}
        fetcher={getTaskStats}
        baseUrl={statsBaseUrl}
        setCallbacks={setTaskStatsCallbacks}
      >
        {({ isValidating, data: taskStats }) => {
          return (
            <TaskHeader
              tabs={tabs}
              auth={auth}
              taskStats={taskStats}
              isValidating={isValidating}
              toggleTaskIndex={toggleTaskIndex}
              createTask={() => openCreateModal()}
              setTaskSortingParams={setTaskSortingParams}
            />
          );
        }}
      </WithSWR>
      {renderTasks()}
    </>
  );
};

TaskIndexPage.propTypes = {
  online: PropTypes.bool.isRequired,
  getTasks: PropTypes.func.isRequired,
  startTask: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  clearTasks: PropTypes.func.isRequired,
  updateTask: PropTypes.func.isRequired,
  destroyTask: PropTypes.func.isRequired,
  updateTasks: PropTypes.func.isRequired,
  getTaskStats: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  toggleTaskIndex: PropTypes.func.isRequired,
  showCreateModal: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createOrDuplicate: PropTypes.string.isRequired,
  taskFormDefaultData: PropTypes.objectOf(PropTypes.any).isRequired
};

const mapStateToProps = ({ task }) => {
  return {
    showCreateModal: task.showCreateModal,
    createOrDuplicate: task.createOrDuplicate,
    taskFormDefaultData: task.taskFormDefaultData
  };
};

export default connect(mapStateToProps, {
  getTasks,
  startTask,
  openToastr,
  updateTask,
  clearTasks,
  destroyTask,
  updateTasks,
  getTaskStats,
  updatePrompt
})(TaskIndexPage);
