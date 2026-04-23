import * as constants from "../../constants/prompt";

const updatePrompt = ({ open, message, callback, headerText, declineText, confirmText, disableWith }) => async (
  dispatch,
  getState,
  { api }
) => {
  function openPrompt() {
    return {
      type: constants.OPEN_PROMPT,
      payload: {
        message,
        callback,
        open: true,
        headerText,
        declineText,
        confirmText,
        disableWith
      }
    };
  }

  function closePrompt() {
    return {
      type: constants.CLOSE_PROMPT,
      payload: {
        open: false,
        message: undefined,
        callback: undefined,
        headerText: undefined,
        declineText: undefined,
        confirmText: undefined,
        disableWith: undefined
      }
    };
  }
  dispatch(open ? openPrompt() : closePrompt());
};

export default updatePrompt;
