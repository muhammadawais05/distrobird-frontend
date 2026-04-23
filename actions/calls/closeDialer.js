import { RESET_DIALER } from "../../constants/calls";

const closeDialer = () => async (dispatch) => {
  dispatch({
    type: RESET_DIALER
  });
};

export default closeDialer;
