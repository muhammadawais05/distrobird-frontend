import generalNotification from "../notifications/general";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { addPubnubCallback } from "../../actions/pubNub/updatePubnubCallbacks";

const dispatch = (func) => window[DISTROBIRD_REDUX_STORE].dispatch(func);

const handleEmailInboxes = (message, channel) => {
  const { action, payload } = message;

  if (action === "connecting") {
    dispatch(
      openToastr(
        generalNotification({
          actionKey: "connecting",
          resource: "emailInboxes",
          notificationText:
            "Hang tight! We'll sync and archive your emails from the past 12 months, except conversations within the past 7 days"
        })
      )
    );
  } else if (action === "inbox-removed" || action === "inbox-added") {
    dispatch(addPubnubCallback("message", `${channel}-inbox-changed`, { action, payload }));
  }
};

export default handleEmailInboxes;
