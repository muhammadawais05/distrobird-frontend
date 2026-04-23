import { v4 as uuidv4 } from "uuid";

import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import NumberOrderNotification from "../../containers/numberOrders/numberOrderNotification";

const showNumberOrderNotification = () => async (dispatch) => {
  const numberOrderNotification = {
    number_orders: [
      {
        id: uuidv4(),
        resource: "number_orders",
        component: NumberOrderNotification,
        wrapperClassName: "notification-card for-incoming-call" // TODO
      }
    ]
  };
  dispatch(openToastr(numberOrderNotification));
};

export default showNumberOrderNotification;
