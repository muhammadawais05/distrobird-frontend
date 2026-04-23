import { SET_MEMBER_STATUS_PAYLOAD } from "../../constants/memberStatus";

const setActiveStatus = (payload) => async (dispatch) => {
  dispatch({ payload, type: SET_MEMBER_STATUS_PAYLOAD });
};

export default setActiveStatus;
