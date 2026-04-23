import * as constants from "../../constants/globalSlideOut";
import { EmptySlideout } from "../../constants/globalSlideOut";

const updateGlobalSlideOut = (data) => async (dispatch, getState, { api }) => {
  function show() {
    return {
      type: constants.SHOW_GLOBAL_SLIDE_OUT,
      payload: {
        showSlideOut: true,
        children: data.children,
        extraClasses: data.extraClasses
      }
    };
  }

  function close() {
    return {
      type: constants.CLOSE_GLOBAL_SLIDE_OUT,
      payload: {
        extraClasses: [],
        showSlideOut: false,
        children: EmptySlideout
      }
    };
  }

  if (data.status) {
    dispatch(show());
  } else {
    dispatch(close());
  }
};

export default updateGlobalSlideOut;
