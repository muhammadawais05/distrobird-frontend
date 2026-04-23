import { useEffect } from "react";
import PropTypes from "prop-types";
import { useDrag } from "react-dnd";
import { connect } from "react-redux";

import OngoingCallBar from "./callBar";
import DistroModal from "../../../components/modal";
import AllDone from "../../tasks/task/campaigns/allDone";
import updateCallCampaignState from "../../../actions/callCampaigns/updateCallCampaignState";

const OngoingCall = ({
  online,
  position,
  resetPosition,
  telnyxAudioRef,
  currentCallData,
  callCampaignDone,
  updateCallCampaignState
}) => {
  useEffect(() => {
    if (!currentCallData) resetPosition();
  }, [resetPosition, currentCallData]);

  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: "box",
      item: { id: "current-call-data", position },
      collect: (monitor) => ({
        isDragging: monitor.isDragging()
      })
    }),
    [position]
  );

  const onClose = () => {
    updateCallCampaignState({ done: false });
  };

  return (
    <>
      {!!Object.keys(currentCallData || {}).length && (
        <OngoingCallBar
          drag={drag}
          online={online}
          position={position}
          telnyxAudioRef={telnyxAudioRef}
          currentCallData={currentCallData}
          updateCallCampaignState={updateCallCampaignState}
        />
      )}
      <DistroModal
        closeModal={onClose}
        open={callCampaignDone}
        modalClass={`manual-send-modal ${callCampaignDone ? "campaign-summary-modal" : ""} relay-modal`}
      >
        <AllDone onClose={onClose} />
      </DistroModal>
    </>
  );
};

OngoingCall.defaultProps = {
  currentCallData: undefined
};

OngoingCall.propTypes = {
  online: PropTypes.bool.isRequired,
  resetPosition: PropTypes.func.isRequired,
  callCampaignDone: PropTypes.bool.isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  position: PropTypes.instanceOf(Object).isRequired,
  updateCallCampaignState: PropTypes.func.isRequired,
  telnyxAudioRef: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ call: { currentCallData }, callCampaign: { done } }) => {
  return { currentCallData, callCampaignDone: done };
};

export default connect(mapStateToProps, { updateCallCampaignState })(OngoingCall);
