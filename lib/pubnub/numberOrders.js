import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { showNumberOrderNotification } from "../../actions/members";

const handleNumberOrders = ({ action }) => {
  if (action === "notification") window[DISTROBIRD_REDUX_STORE].dispatch(showNumberOrderNotification());
};

export default handleNumberOrders;
