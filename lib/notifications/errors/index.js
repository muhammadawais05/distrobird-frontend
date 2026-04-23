import { v4 as uuidv4 } from "uuid";

import errorHandler from "./errorHandler";
import authErrorHandler from "./authErrorHandler";
import { Error400, Error403, Error404, Error500 } from "../../../containers/common/notifications/errorsNotification";

const collection = {
  400: Error400,
  403: Error403,
  404: Error404,
  500: Error500
};
const wrapperClassName = "notification-card";

const errorIndex = (response) => {
  if (collection[response.status] !== undefined) {
    if (response.data.errors?.[0]?.detail) {
      errorHandler({
        id: uuidv4(),
        wrapperClassName,
        component: collection[response.status],
        detail: response.data.errors[0].detail
      });
    } else if (response.data.error) {
      authErrorHandler({
        id: uuidv4(),
        wrapperClassName,
        detail: response.data.error,
        component: collection[response.status]
      });
    }
  }
};

export default errorIndex;
