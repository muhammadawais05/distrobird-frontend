import generalNotification from "../notifications/general";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";

const handleLicenses = ({ action }) => {
  if (action === "license-updated")
    window[DISTROBIRD_REDUX_STORE].dispatch(
      openToastr(
        generalNotification({
          autoDismiss: false,
          resource: "licenses",
          actionKey: "afterLicenseChanged"
        })
      )
    );
};

export default handleLicenses;
