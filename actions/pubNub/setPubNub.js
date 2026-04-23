import * as constants from "../../constants/pubNub";

const setPubNub = (pubNub) => async (dispatch) => {
  function setValue(data) {
    return {
      type: constants.SET_PUB_NUB,
      payload: {
        pubNub: data
      }
    };
  }
  dispatch(setValue(pubNub));
};

export default setPubNub;
