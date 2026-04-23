import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useEffect } from "react";

import Image from "./image";
import SuspenseComponent from "./suspense";
import useDialer from "./hooks/calls/useDialer";
import LineSkeleton from "./skeletons/common/line";
import dialPadIconImage from "../public/images/dial-pad-icon.svg";
import { doNothing, isEnterKeyEvent } from "../lib/object";
import DialerDropDown from "../containers/calls/outBoundCalls/dialerDropDown";
import DropdownWrapper from "../containers/common/animations/dropdownWrapper";
import AnimationWrapper from "../containers/common/animations/animationWrapper";

const DialerAction = ({ auth, online, balance, currentCallData, client: telnyxClient }) => {
  const { toggleDialer, openDropdownDialer } = useDialer();

  useEffect(() => {
    if (Object.keys(currentCallData || {}).length && openDropdownDialer) toggleDialer();
  }, [currentCallData, openDropdownDialer, toggleDialer]);

  return (
    <div className="dropdown">
      <SuspenseComponent
        hasData
        auth={auth}
        data={balance === undefined ? undefined : telnyxClient}
        skeleton={() => <LineSkeleton height={25} width={40} />}
        component={() => (
          <>
            <div
              tabIndex="0"
              role="button"
              data-tip="Calls"
              aria-haspopup="true"
              onKeyUp={currentCallData ? doNothing : (e) => isEnterKeyEvent(e) && toggleDialer()}
              onClick={currentCallData ? doNothing : toggleDialer}
              className="dropdown-trigger header-icon-wrapper qtip tip-bottom"
            >
              <Image alt="dial icon" className="header-icon" src={dialPadIconImage} />
            </div>
            <AnimationWrapper>
              {openDropdownDialer && (
                <DropdownWrapper>
                  <DialerDropDown online={online} />
                </DropdownWrapper>
              )}
            </AnimationWrapper>
          </>
        )}
      />
    </div>
  );
};

DialerAction.defaultProps = {
  client: undefined,
  balance: undefined,
  currentCallData: undefined
};

DialerAction.propTypes = {
  balance: PropTypes.number,
  online: PropTypes.bool.isRequired,
  client: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object)
};

const mapStateToProps = ({ balance: { balance }, telnyxClient: { client }, call: { currentCallData } }) => ({
  client,
  balance,
  currentCallData
});

export default connect(mapStateToProps)(DialerAction);
