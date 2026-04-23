import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import setPlatformSubscriptionUpdate from "../../actions/platformSubscriptions/setPlatformSubscriptionUpdate";

const handlePlatformSubscriptions = ({ action }) => {
  if (action === "update-platform-subscription") {
    window[DISTROBIRD_REDUX_STORE].dispatch(setPlatformSubscriptionUpdate(true));
  }
};

export default handlePlatformSubscriptions;
