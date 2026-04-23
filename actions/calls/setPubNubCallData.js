import * as constants from "../../constants/calls";

const setPubNubCallData = (payload) => async (dispatch, getState, { api }) => {
  function onSuccess() {
    return {
      type: constants.SET_PUB_NUB_CALL_DATA,
      payload: {
        pubNubCallData: payload
      }
    };
  }

  if (payload) {
    dispatch(onSuccess());
  }
};

export default setPubNubCallData;
