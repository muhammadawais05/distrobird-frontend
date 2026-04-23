import PropTypes from "prop-types";
import { backOff } from "exponential-backoff";
import { Detector } from "react-detect-offline";
import { connect, useDispatch } from "react-redux";
import { useEffect, useCallback, useRef } from "react";

import setOnline from "../../actions/online/setOnline";
import saveClientStatus from "../../actions/users/saveClientStatus";

// NOTE: this needs to correspond with settings in backend config
const INTERVAL = process.env.NEXT_PUBLIC_STAGE === "development" ? 30000 : 15000;

const Online = ({ pubNub, children, memberId }) => {
  const timeout = useRef();

  const dispatch = useDispatch();

  const setClientStatus = useCallback(() => {
    return dispatch(saveClientStatus()).catch();
  }, [dispatch]);

  const pingClientStatus = useCallback(async () => {
    try {
      await backOff(setClientStatus);
      if (pubNub) timeout.current = setTimeout(pingClientStatus, INTERVAL);
    } catch (e) {
      // handle error
    }
  }, [pubNub, setClientStatus]);

  useEffect(() => {
    pingClientStatus();
    return () => window.clearTimeout(timeout.current);
  }, [memberId, pingClientStatus]);

  const onChange = useCallback(
    (isOnline) => {
      dispatch(setOnline(isOnline));
    },
    [dispatch]
  );

  return (
    <Detector
      onChange={onChange}
      render={({ online }) => children(online)}
      polling={{ url: "https://icanhazip.com/" }}
    />
  );
};

Online.defaultProps = {
  pubNub: undefined,
  memberId: undefined
};

Online.propTypes = {
  memberId: PropTypes.string,
  pubNub: PropTypes.instanceOf(Object),
  children: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth: { member }, pubNub: { pubNub } }) => ({
  pubNub,
  memberId: member?.id
});

export default connect(mapStateToProps)(Online);
