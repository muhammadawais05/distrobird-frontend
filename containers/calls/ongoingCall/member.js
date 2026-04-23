import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../components/image";
import inviteImage from "../../../public/images/invite.svg";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import callTransferColdImage from "../../../public/images/call-transfer-cold.svg";
// import callTransferWarmImage from "../../../public/images/call-transfer-warm.svg";

const Member = ({ member, invite, transfer, disableTransfer }) => {
  const [disabled, setDisabled] = useState(false);

  const onClickColdTransfer = () => {
    if (disabled || !member.numbers_count) return;

    setDisabled(true);
    transfer("member", member.id).finally(() => setDisabled(false));
  };

  // const onClickWarmTransfer = () => {
  //   if (disabled) return;

  //   setDisabled(true);
  //   invite(member.id).finally(() => setDisabled(false));
  // };

  const onClickInvite = () => {
    if (disabled) return;

    setDisabled(true);
    invite(member.id).finally(() => setDisabled(false));
  };

  return (
    <div className="dropdown-item team-member-link-block has-btn">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            {getImageOrIcon(
              {
                initial: member.label[0],
                imageUrl: member.picture,
                colorCode: member.color_code
              },
              "avatar",
              "avatar-placeholder avatar"
            )}
          </div>
          <div className="level-item agent-name">{member.label}</div>
        </div>
        <div className="level-right">
          {!disableTransfer && (
            <div className="level-item level-item-link-container">
              <button
                type="button"
                onClick={onClickColdTransfer}
                className="button is-small is-link"
                disabled={disabled || !member.numbers_count}
              >
                <Image alt="mute mic" className="call-action-icon" src={callTransferColdImage} />
              </button>
            </div>
          )}
          {/* <div className="level-item level-item-link-container">
            <button
              type="button"
              disabled={disabled}
              onClick={onClickWarmTransfer}
              className="button is-small is-link"
            >
              <Image
                alt="mute mic"
                src={callTransferWarmImage}
                className="call-action-icon"
              />
            </button>
          </div> */}
          <div className="level-item level-item-link-container">
            <button type="button" disabled={disabled} onClick={onClickInvite} className="button is-small is-link">
              <Image alt="mute mic" className="call-action-icon" src={inviteImage} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

Member.propTypes = {
  invite: PropTypes.func.isRequired,
  transfer: PropTypes.func.isRequired,
  disableTransfer: PropTypes.bool.isRequired,
  member: PropTypes.instanceOf(Object).isRequired
};

export default Member;
