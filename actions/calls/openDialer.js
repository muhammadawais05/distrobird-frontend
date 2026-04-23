import { SET_DIALER } from "../../constants/calls";

const openDialer = (payload) => async (dispatch) => {
  dispatch({
    type: SET_DIALER,
    payload: { ...(payload || {}), open: true }
  });
};

export default openDialer;
