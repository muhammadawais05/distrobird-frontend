import PropTypes from "prop-types";
import { useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { deletePubnubCallback, registerPubnubCallback } from "../../../actions/pubNub/updatePubnubCallbacks";

// NOTE: https://sodocumentation.net/pubnub/topic/6037/channel-specific-callbacks-for-v4-sdks

const usePubnubCallback = ({ callback, callbackKey }) => {
  const dispatch = useDispatch();
  const payload = useSelector((state) => state.pubnubCallbacks.message[callbackKey]);

  const callbackRef = useRef(callback);

  // NOTE: This useEffect must come before others
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (payload) callbackRef.current(payload);
  }, [payload]);

  useEffect(() => {
    if (callbackKey) dispatch(registerPubnubCallback(callbackKey));

    return () => {
      if (callbackKey) dispatch(deletePubnubCallback("message", callbackKey));
    };
  }, [callbackKey, dispatch]);

  return null;
};

usePubnubCallback.defaultProps = {
  callbackKey: undefined
};

usePubnubCallback.propTypes = {
  callbackKey: PropTypes.string,
  callback: PropTypes.func.isRequired
};

export default usePubnubCallback;
