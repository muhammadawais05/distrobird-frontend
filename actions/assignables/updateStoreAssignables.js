import { UPDATE_STORE_ASSIGNABLES } from "../../constants/assignables";

const updateStoreAssignables = (payload) => async (dispatch) => {
  dispatch({
    payload,
    type: UPDATE_STORE_ASSIGNABLES
  });
};

export default updateStoreAssignables;
