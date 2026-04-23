import { UPDATE_NAVIGATOR_SLIDE_OUT } from "../../constants/navigatorSlideout";

const updateNavigatorSlideOut = (data) => async (dispatch) => {
  dispatch({
    payload: data,
    type: UPDATE_NAVIGATOR_SLIDE_OUT
  });
};

export default updateNavigatorSlideOut;
