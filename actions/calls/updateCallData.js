import { UPDATE_CALL_DATA } from "../../constants/calls";

const updateCallData = (payload) => async (dispatch) => {
  dispatch({
    payload,
    type: UPDATE_CALL_DATA
  });
};

export default updateCallData;
