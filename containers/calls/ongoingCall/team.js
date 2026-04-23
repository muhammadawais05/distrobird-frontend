import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../components/image";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import callTransferColdImage from "../../../public/images/call-transfer-cold.svg";

const Team = ({ team, transfer }) => {
  const [disabled, setDisabled] = useState(false);

  const onClickColdTransfer = () => {
    if (disabled || !team.numbers_count) return;

    setDisabled(true);
    transfer("team", team.id).finally(() => setDisabled(false));
  };

  return (
    <div className="dropdown-item team-member-link-block has-btn">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            {getImageOrIcon(
              {
                initial: team.label[0],
                colorCode: team.color_code
              },
              "avatar",
              "avatar-placeholder avatar"
            )}
          </div>
          <div className="level-item agent-name">{team.label}</div>
        </div>
        <div className="level-right">
          <div className="level-item level-item-link-container">
            <button
              type="button"
              onClick={onClickColdTransfer}
              className="button is-small is-link"
              disabled={disabled || !team.numbers_count}
            >
              <Image alt="mute mic" className="call-action-icon" src={callTransferColdImage} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

Team.propTypes = {
  transfer: PropTypes.func.isRequired,
  team: PropTypes.instanceOf(Object).isRequired
};

export default Team;
