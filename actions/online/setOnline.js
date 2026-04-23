import { SET_ONLINE } from "../../constants/online";

const setOnline = (payload) => async (dispatch) => {
  dispatch({ payload, type: SET_ONLINE });
};

export default setOnline;
