import { TOGGLE_ADD_CREDIT_MODAL } from "../../constants/balance";

const toggleAddCreditModal = () => async (dispatch) => {
  const update = () => {
    return { type: TOGGLE_ADD_CREDIT_MODAL };
  };
  dispatch(update());
};

export default toggleAddCreditModal;
