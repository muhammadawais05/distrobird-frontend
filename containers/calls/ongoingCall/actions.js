import qs from "qs";
import Router from "next/router";
import { useState } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import { getModelName } from "../../../config/modelMap";
import { stringifyUrlAndParams } from "../../../lib/object";
import inboxIcon from "../../../public/images/inbox-icon.svg";
import endCallImage from "../../../public/images/end-call.svg";
import muteMicImage from "../../../public/images/mute-mic.svg";
import holdCallImage from "../../../public/images/hold-call.svg";
import numberPadImage from "../../../public/images/number-pad.svg";
import unmuteMicImage from "../../../public/images/unmute-mic.svg";
import unholdCallImage from "../../../public/images/unhold-call.svg";
import holdOrUnhold from "../../../actions/conferences/holdOrUnhold";
import settingsTwoImage from "../../../public/images/settings-two.svg";
import callTransferImage from "../../../public/images/call-transfer.svg";

const CallActions = ({
  auth,
  online,
  hangUp,
  telnyxCall,
  currentTab,
  holdOrUnhold,
  setCurrentTab,
  currentCallData
}) => {
  const [hold, setHold] = useState(false);
  const [mute, setMute] = useState(false);
  const [holding, setHolding] = useState(false);

  const toggleMute = () => {
    if (!telnyxCall) return;

    if (mute) {
      telnyxCall.unmuteAudio();
    } else {
      telnyxCall.muteAudio();
    }
    setMute(!mute);
  };

  const toggleHold = () => {
    if (holding || !online || !currentCallData.bridged || `${currentCallData.member_id}` !== `${auth.member.id}`)
      return;

    setHolding(true);
    const url = stringifyUrlAndParams(
      getPath("holdOrUnholdConferencePath", {
        organization_id: auth.organization.id,
        conference_id: currentCallData.call_id
      }).as,
      { hold: !hold }
    );
    holdOrUnhold(url)
      .then(() => {
        setHold(!hold);
      })
      .finally(() => setHolding(false));
  };

  const setTab = (tab) => {
    if (tab === currentTab) {
      setCurrentTab("");
      return;
    }
    setCurrentTab(tab);
  };

  const renderHold = () => {
    return (
      <div
        aria-hidden
        onClick={toggleHold}
        className={`call-action${
          holding || !online || !currentCallData.bridged || `${currentCallData.member_id}` !== `${auth.member.id}`
            ? " disabled"
            : ""
        }`}
      >
        <Image alt="mute mic" className="call-action-icon" src={hold ? unholdCallImage : holdCallImage} />
      </div>
    );
  };

  const renderTransfer = () => {
    return (
      <div
        aria-hidden
        onClick={() => {
          if (!currentCallData.bridged || `${currentCallData.member_id}` !== `${auth.member.id}`) return;
          setTab("transfer");
        }}
        className={`call-action${
          !currentCallData.bridged || `${currentCallData.member_id}` !== `${auth.member.id}` ? " disabled" : ""
        }`}
      >
        <Image className="call-action-icon" alt="transfer call to teammate" src={callTransferImage} />
      </div>
    );
  };

  const navToInbox = () => {
    const { as, href } = getPath("inboxPath", {
      organization_id: auth.organization.attributes.slug
    });
    const fragments = {
      person_id: currentCallData.person.id,
      callable_id: currentCallData.callable_id,
      callable_type: getModelName(currentCallData.callable_type)
    };
    Router.push(href, `${as}?${qs.stringify(fragments)}`);
  };

  return (
    <div className="floating-dialer-actions">
      <div className="floating-dialer-btn-group call-action-wrapper">
        <div aria-hidden onClick={navToInbox} className="call-action">
          <Image alt="inbox history" className="call-action-icon" src={inboxIcon} />
        </div>
        <div
          aria-hidden
          onClick={() => {
            if (telnyxCall) setTab("settings");
          }}
          className={`call-action${telnyxCall ? "" : " disabled"}`}
        >
          <Image alt="inbox history" className="call-action-icon" src={settingsTwoImage} />
        </div>
        <div aria-hidden onClick={() => setTab("keypad")} className="call-action dropdown-trigger">
          <Image alt="toggle number pad" className="call-action-icon" src={numberPadImage} />
        </div>
        {renderTransfer()}
        {renderHold()}
        <div aria-hidden onClick={toggleMute} className={`call-action${telnyxCall ? "" : " disabled"}`}>
          <Image alt="mute mic" className="call-action-icon" src={mute ? muteMicImage : unmuteMicImage} />
        </div>
        <div
          aria-hidden
          onClick={() => hangUp()}
          className={`call-action for-end-call${!online || !telnyxCall ? " disabled" : ""}`}
        >
          <Image alt="end call" src={endCallImage} />
        </div>
      </div>
    </div>
  );
};

CallActions.defaultProps = {
  telnyxCall: undefined
};

CallActions.propTypes = {
  online: PropTypes.bool.isRequired,
  hangUp: PropTypes.func.isRequired,
  currentTab: PropTypes.string.isRequired,
  holdOrUnhold: PropTypes.func.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  telnyxCall: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { holdOrUnhold })(CallActions);
