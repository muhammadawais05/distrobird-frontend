import generalNotification from "../notifications/general";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";

// TODO: ask Edwin how he wants to show this. Note: there will be no navigation for now
const handleMentions = ({ action }) => {
  if (action === "new-mention")
    window[DISTROBIRD_REDUX_STORE].dispatch(
      openToastr(
        generalNotification({
          resource: "mentions",
          notificationText: "You were mentioned in a comment!"
        })
      )
    );
};

export default handleMentions;
