import { normalizeData } from "../object";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import setActiveStatus from "../../actions/memberStatuses/setActiveStatus";

const handleMemberStatuses = ({ action, payload }) => {
  if (action === "update-notification") {
    window[DISTROBIRD_REDUX_STORE].dispatch(setActiveStatus({ activeStatus: normalizeData({ data: payload }) }));
  }
};

export default handleMemberStatuses;
