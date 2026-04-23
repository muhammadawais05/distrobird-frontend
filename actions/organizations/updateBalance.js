import { UPDATE_BALANCE } from "../../constants/balance";

const updateBalance = (payload) => async (dispatch) => {
  const update = () => {
    return { payload, type: UPDATE_BALANCE };
  };
  dispatch(update());
};

export default updateBalance;
