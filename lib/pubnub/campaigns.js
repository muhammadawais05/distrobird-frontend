import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { showCampaignNotification } from "../../actions/members";

const handleCampaigns = ({ action, payload }) => {
  if (action === "notification") window[DISTROBIRD_REDUX_STORE].dispatch(showCampaignNotification(payload.title));
};

export default handleCampaigns;
