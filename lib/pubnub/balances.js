import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import updateBalance from "../../actions/organizations/updateBalance";

const handleBalance = ({ action, payload }) => {
  if (action === "update-balance") {
    window[DISTROBIRD_REDUX_STORE].dispatch(updateBalance(payload));
  }
};

export default handleBalance;
