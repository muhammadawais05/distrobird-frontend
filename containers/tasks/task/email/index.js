import PropTypes from "prop-types";
import { useRef, useState, useCallback } from "react";

import TaskNote from "../taskNote";
import TaskType from "../taskType";
import SendModal from "./sendModal";
import Completed from "../completed";
import PersonInfo from "../personInfo";
import StartButton from "../startButton";
import TaskPriority from "../taskPriority";
import TaskActionDropdown from "../taskActionDropdown";
import DistroModal from "../../../../components/modal";
import MarkAsCompleteButton from "../markAsCompleteButton";
import { dispatchOtherReplay } from "../../../../lib/object";

const EmailTask = ({
  auth,
  task,
  person,
  online,
  channels,
  startTask,
  deleteTask,
  onComplete,
  clearbitData,
  openEditModal,
  openCreateModal,
  compareTaskByHeader
}) => {
  const { attributes } = task;

  const initialValues = useRef();
  const [starting, setStarting] = useState(false);
  const [openComposeModal, setOpenComposeModal] = useState(false);

  const toggleComposeModal = useCallback(() => setOpenComposeModal((val) => !val), []);
  const toggleStarting = useCallback(() => setStarting((val) => !val), []);

  const start = useCallback(() => {
    if (!online || starting || openComposeModal) return undefined;

    toggleStarting();
    dispatchOtherReplay(start);

    return startTask(task.id)
      .then((response) => {
        const channelName = response.data.channel.channel_name;
        const personName = person.attributes.full_name || person.attributes.name || "";
        initialValues.current = {
          channel: [
            {
              id: response.data.channel.id,
              name: `${personName || ""}${personName ? " - " : ""}${channelName}`
            }
          ],
          source: [
            {
              id: response.data.source.id,
              name: `${response.data.source.assignable_name} - ${response.data.source.source_name}`
            }
          ],
          body: response.data.signature
        };
        toggleComposeModal();
      })
      .catch()
      .finally(toggleStarting);
  }, [
    online,
    task.id,
    starting,
    startTask,
    toggleStarting,
    openComposeModal,
    toggleComposeModal,
    person.attributes.name,
    person.attributes.full_name
  ]);

  const afterSend = useCallback(
    (res) => {
      compareTaskByHeader(res);
      toggleComposeModal();
    },
    [toggleComposeModal, compareTaskByHeader]
  );

  const renderSendModal = useCallback(() => {
    return (
      <DistroModal open={openComposeModal} closeModal={toggleComposeModal} modalClass="create-macro-modal relay-modal">
        <header className="relay-modal-header">
          <div className="relay-modal-header-text">Compose Message</div>
          <div className="close-button" onClick={toggleComposeModal} />
        </header>
        <div className="relay-modal-body conversation-content-wrapper input-group">
          <section className="conversation-content-input">
            <SendModal
              task={task}
              auth={auth}
              online={online}
              afterSend={afterSend}
              initialValues={initialValues.current}
            />
          </section>
        </div>
      </DistroModal>
    );
  }, [afterSend, auth, online, openComposeModal, task, toggleComposeModal]);
  return (
    <>
      {renderSendModal()}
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
            disabled={!online || starting || openComposeModal}
          />
          <MarkAsCompleteButton status={attributes.status} onClick={onComplete} />
          <Completed status={attributes.status} />
          <TaskActionDropdown
            auth={auth}
            task={task}
            online={online}
            deleteTask={deleteTask}
            openEditModal={openEditModal}
            openCreateModal={openCreateModal}
            compareTaskByHeader={compareTaskByHeader}
          />
          <TaskPriority priority={attributes.priority} />
        </div>
      </div>
    </>
  );
};

EmailTask.defaultProps = {
  person: undefined,
  channels: undefined,
  clearbitData: undefined
};

EmailTask.propTypes = {
  online: PropTypes.bool.isRequired,
  person: PropTypes.instanceOf(Object),
  startTask: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
  channels: PropTypes.instanceOf(Object),
  openEditModal: PropTypes.func.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  openCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

export default EmailTask;
