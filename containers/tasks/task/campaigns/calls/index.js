import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import AllDone from "../allDone";
import noSource from "../noSource";
import TaskNote from "../../taskNote";
import TaskType from "../../taskType";
import CampaignInfo from "../campaignInfo";
import StartButton from "../../startButton";
import TaskPriority from "../../taskPriority";
import DistroModal from "../../../../../components/modal";
import { nextCallData } from "../../../../../lib/callUtil";
import { dispatchOtherReplay } from "../../../../../lib/object";
import updateCallData from "../../../../../actions/calls/updateCallData";
import { openToastr } from "../../../../../reducers/toastrBox/toastrBoxReducer";
import getNextAudience from "../../../../../actions/campaignAudiences/getNextAudience";

const CallCampaignTask = ({
  task,
  online,
  sequence,
  taskable,
  openToastr,
  telnyxClient,
  updateCallData,
  getNextAudience,
  currentCallData
}) => {
  const [allDone, setAllDone] = useState(false);
  const [starting, setStarting] = useState(false);

  const onClose = () => setAllDone(false);

  const onClickStartButton = useCallback(() => {
    if (!online || starting || currentCallData) return undefined;

    dispatchOtherReplay(onClickStartButton);

    setStarting(true);
    return getNextAudience({ sequence_item_id: taskable.id })
      .then((res) => {
        if (res.campaign_audience) {
          const data = nextCallData(res);
          if (data.number || data.verifiedNumber) {
            updateCallData({ currentCallData: data });
          } else {
            openToastr(noSource("Sorry! We could not find a number for you to use in this campaign."));
          }
        } else {
          setAllDone(true);
        }
      })
      .catch()
      .finally(() => {
        setStarting(false);
      });
  }, [online, starting, openToastr, taskable.id, updateCallData, currentCallData, getNextAudience]);

  return (
    <>
      <div className={`task-card ${task.attributes.status === "completed" ? " complete" : ""}`}>
        <div className="task-card-header">
          <CampaignInfo task={task} sequence={sequence} taskable={taskable} />
          <TaskType taskType={task.attributes.task_type} />
        </div>
        <TaskNote note={task.attributes.note} />
        <div className="task-actions">
          <StartButton
            text="Start"
            onClick={onClickStartButton}
            status={task.attributes.status}
            disabled={!!currentCallData || !telnyxClient}
          />
          <TaskPriority priority={task.attributes.priority} />
        </div>
      </div>
      <DistroModal
        open={allDone}
        closeModal={onClose}
        modalClass={`manual-send-modal ${allDone ? "campaign-summary-modal" : ""} relay-modal`}
      >
        <AllDone onClose={onClose} />
      </DistroModal>
    </>
  );
};

CallCampaignTask.defaultProps = {
  telnyxClient: undefined,
  currentCallData: undefined
};

CallCampaignTask.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateCallData: PropTypes.func.isRequired,
  telnyxClient: PropTypes.instanceOf(Object),
  getNextAudience: PropTypes.func.isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  sequence: PropTypes.instanceOf(Object).isRequired,
  taskable: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ telnyxClient: { client: telnyxClient }, call: { currentCallData } }) => {
  return { currentCallData, telnyxClient };
};

export default connect(mapStateToProps, {
  openToastr,
  updateCallData,
  getNextAudience
})(CallCampaignTask);
