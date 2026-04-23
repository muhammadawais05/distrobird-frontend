import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";

const showCampaignNotification = (notificationText) => async (dispatch) => {
  dispatch(
    openToastr(
      generalNotification({
        notificationText,
        resource: "sequence-items"
      })
    )
  );
};

export default showCampaignNotification;
