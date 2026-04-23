import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import TaskNote from "../taskNote";
import TaskType from "../taskType";
import Completed from "../completed";
import PersonInfo from "../personInfo";
import StartButton from "../startButton";
import TaskPriority from "../taskPriority";
import TaskActionDropdown from "../taskActionDropdown";
import MarkAsCompleteButton from "../markAsCompleteButton";
import { dispatchOtherReplay } from "../../../../lib/object";
import useDialer from "../../../../components/hooks/calls/useDialer";

const CallTask = ({
  auth,
  task,
  person,
  online,
  channels,
  startTask,
  deleteTask,
  onComplete,
  telnyxClient,
  clearbitData,
  openEditModal,
  toggleTaskIndex,
  openCreateModal,
  currentCallData,
  compareTaskByHeader
}) => {
  const { attributes } = task;

  const [starting, setStarting] = useState(false);
  const { triggerOpenDialer, openDropdownDialer } = useDialer();

  const toggleStarting = useCallback(() => setStarting((val) => !val), []);

  const start = useCallback(() => {
    if (!online || starting || currentCallData || !telnyxClient || openDropdownDialer) return undefined;

    dispatchOtherReplay(start);

    toggleStarting();
    return startTask(task.id)
      .then((response) => {
        const dialerData = {
          metaData: { task_id: task.id },
          phone_number: response.data.channel.channel_name,
          phoneNumberCountry: response.data.channel.country.toLowerCase(),
          source: {
            source_type: response.data.source.source_type,
            label: `${response.data.source.friendly_name || response.data.source.source_name} - ${
              response.data.source.assignable_name
            }`,
            value: `${response.data.source.source_type}-${response.data.source.id}`
          }
        };
        triggerOpenDialer(dialerData);
        toggleTaskIndex();
      })
      .catch(toggleStarting);
  }, [
    online,
    task.id,
    starting,
    startTask,
    telnyxClient,
    toggleStarting,
    currentCallData,
    toggleTaskIndex,
    triggerOpenDialer,
    openDropdownDialer
  ]);

  return (
    <div className={`task-card ${attributes.status === "completed" ? " complete" : ""}`}>
      <div className="task-card-header">
        <PersonInfo task={task} person={person} channels={channels} clearbitData={clearbitData} />
        <TaskType taskType={attributes.task_type} />
      </div>
      <TaskNote note={attributes.note} />
      <div className="task-actions">
        <StartButton
          text="Start"
          onClick={start}
          status={attributes.status}
          disabled={!online || starting || !telnyxClient || !!currentCallData || openDropdownDialer}
        />
        <MarkAsCompleteButton status={attributes.status} onClick={onComplete} />
        <Completed status={attributes.status} />
        <TaskActionDropdown
          auth={auth}
          task={task}
          start={start}
          online={online}
          deleteTask={deleteTask}
          openEditModal={openEditModal}
          openCreateModal={openCreateModal}
          compareTaskByHeader={compareTaskByHeader}
        />
        <TaskPriority priority={attributes.priority} />
      </div>
    </div>
  );
};

CallTask.defaultProps = {
  person: undefined,
  channels: undefined,
  telnyxClient: undefined,
  clearbitData: undefined,
  currentCallData: undefined
};

CallTask.propTypes = {
  online: PropTypes.bool.isRequired,
  person: PropTypes.instanceOf(Object),
  startTask: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
  channels: PropTypes.instanceOf(Object),
  openEditModal: PropTypes.func.isRequired,
  toggleTaskIndex: PropTypes.func.isRequired,
  telnyxClient: PropTypes.instanceOf(Object),
  clearbitData: PropTypes.instanceOf(Object),
  openCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  task: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

const mapStateToProps = ({ telnyxClient: { client: telnyxClient }, call: { currentCallData } }) => {
  return { currentCallData, telnyxClient };
};

export default connect(mapStateToProps, {})(CallTask);
