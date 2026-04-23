import * as constants from "../../constants/calls";

const setConferenceCallParticipantPayload = data => async (
  dispatch,
  getState,
  { api }
) => {
  function setValue() {
    return {
      type: constants.SET_CONFERENCE_PARTICIPANT_PAYLOAD,
      payload: {
        conferenceCallParticipantPayload: data
      }
    };
  }
  dispatch(setValue());
};

export default setConferenceCallParticipantPayload;
