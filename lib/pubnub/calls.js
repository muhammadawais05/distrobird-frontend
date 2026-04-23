import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import setPubNubCallData from "../../actions/calls/setPubNubCallData";

const handleCalls = ({ payload, action }) => {
  window[DISTROBIRD_REDUX_STORE].dispatch(setPubNubCallData({ ...payload, action }));
};

export default handleCalls;
