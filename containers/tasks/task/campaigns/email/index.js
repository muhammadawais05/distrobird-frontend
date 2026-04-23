import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import AllDone from "../allDone";
import SendModal from "./sendModal";
import TaskNote from "../../taskNote";
import TaskType from "../../taskType";
import CampaignInfo from "../campaignInfo";
import StartButton from "../../startButton";
import TaskPriority from "../../taskPriority";
import DistroModal from "../../../../../components/modal";
import { dispatchOtherReplay } from "../../../../../lib/object";
import getNextAudience from "../../../../../actions/campaignAudiences/getNextAudience";

const EmailCampaignTask = ({ auth, task, online, sequence, taskable, getNextAudience }) => {
  const [open, setOpen] = useState(false);
  const [allDone, setAllDone] = useState(false);

  const [starting, setStarting] = useState(false);
  const [initialData, setInitialData] = useState({});

  const onClose = () => setOpen(false);

  const onClickStartButton = useCallback(() => {
    if (starting || !online) return undefined;

    dispatchOtherReplay(onClickStartButton);

    setStarting(true);
    return getNextAudience({ sequence_item_id: taskable.id })
      .then((res) => {
        if (res.campaign_audience) {
          setInitialData({
            person: Object.values(res.person)[0],
            channel: Object.values(res.channel)[0],
            sequence: Object.values(res.sequence)[0],
            emailInbox: Object.values(res.email_inbox)[0],
            sequenceItem: Object.values(res.sequence_item)[0],
            emailCampaign: Object.values(res.email_campaign)[0],
            campaignAudience: Object.values(res.campaign_audience)[0],
            campaignTemplate: Object.values(res.campaign_template)[0]
          });
          setAllDone(false);
          setOpen(true);
        } else {
          setAllDone(true);
          setOpen(true);
        }
      })
      .finally(() => {
        setStarting(false);
      });
  }, [starting, online, taskable.id, getNextAudience]);

  return (
    <>
      <div className={`task-card ${task.attributes.status === "completed" ? " complete" : ""}`}>
        <div className="task-card-header">
          <CampaignInfo task={task} sequence={sequence} taskable={taskable} />
          <TaskType taskType={task.attributes.task_type} />
        </div>
        <TaskNote note={task.attributes.note} />
        <div className="task-actions">
          <StartButton text="Start" onClick={onClickStartButton} status={task.attributes.status} />
          <TaskPriority priority={task.attributes.priority} />
        </div>
      </div>
      <DistroModal
        open={open}
        closeModal={onClose}
        modalClass={`manual-send-modal ${allDone ? "campaign-summary-modal" : ""} relay-modal`}
      >
        {allDone ? (
          <AllDone onClose={onClose} />
        ) : (
          <SendModal auth={auth} online={online} onClose={onClose} setAllDone={setAllDone} initialData={initialData} />
        )}
      </DistroModal>
    </>
  );
};

EmailCampaignTask.propTypes = {
  online: PropTypes.bool.isRequired,
  getNextAudience: PropTypes.func.isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  taskable: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getNextAudience })(EmailCampaignTask);
