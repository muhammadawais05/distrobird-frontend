import generalNotification from "../notifications/general";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";

const handleRoles = ({ action }) => {
  if (action === "role-updated")
    window[DISTROBIRD_REDUX_STORE].dispatch(
      openToastr(
        generalNotification({
          resource: "roles",
          autoDismiss: false,
          actionKey: "afterRoleChanged"
        })
      )
    );
};

export default handleRoles;
