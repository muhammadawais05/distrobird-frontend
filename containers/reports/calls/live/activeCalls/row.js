import Link from "next/link";
import PropTypes from "prop-types";
import { useCallback } from "react";

import getPath from "../../../../../config/url";
import Image from "../../../../../components/image";
import { capitalize } from "../../../../../lib/object";
import { formatTableTime } from "../../../../../lib/dateUtil";
import { getImageOrIcon } from "../../../../../lib/resourceUtil/people";
import { connectionStatus } from "../../../../../lib/resourceUtil/call";
import icons8BuyUpgradeImage from "../../../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../../../../components/payment/featureUpgradeTrigger1";

const ActiveCallRow = ({
  auth,
  online,
  person,
  member,
  bargeIn,
  conference,
  clearbitData,
  telnyxClient,
  currentCallData,
  licensedToWhisper,
  licensedToMonitor,
  licensedToBargeIn,
  conferenceInteraction
}) => {
  const {
    id,
    attributes: { answered, direction, created_at: createdAt }
  } = conference;

  const renderUpgradeTrigger = useCallback((mode) => {
    let title;
    let permissionKey;

    if (mode === "whisper") {
      permissionKey = "call_whisper_allowed";
      title = "Upgrade to whisper in live calls";
    } else if (mode === "monitor") {
      permissionKey = "call_listen_allowed";
      title = "Upgrade to listen in live calls";
    } else {
      permissionKey = "call_barge_in_allowed";
      title = "Upgrade to barge in live calls";
    }

    return (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          title={title}
          permissionValue
          productKey="voice"
          tooltipClassName="right"
          featureKey="call_barging"
          permissionKey={permissionKey}
        />
      </div>
    );
  }, []);

  return (
    <div className="table-row">
      <div className="table-cell">{formatTableTime(createdAt)}</div>
      <div className="table-cell">
        {member ? (
          <div className="table-contact-group">
            {getImageOrIcon({
              initial: member.attributes.name[0],
              colorCode: member.attributes.color_code,
              imageUrl: member.attributes.profile_picture_thumbnail
            })}
            <Link
              {...getPath("showMemberPath", {
                id: member.id,
                organization_id: auth.organization.attributes.slug
              })}
            >
              <a className="table-contact-name">{member.attributes.name}</a>
            </Link>
          </div>
        ) : (
          "--"
        )}
      </div>
      <div className="table-cell">
        <div className="table-icon-group">
          <Image alt="" className="call-icon" src={`/images/${direction}-call-arrow.svg`} />
          <p className="table-icon-desc">{capitalize(direction)}</p>
        </div>
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          {getImageOrIcon({
            colorCode: person.attributes.color_code,
            initial: person.attributes.full_name?.[0],
            imageUrl: clearbitData?.attributes?.email_data?.avatar
          })}
          <span className="table-contact-name">
            {person.attributes.full_name || conferenceInteraction.attributes.channel_name}
          </span>
        </div>
      </div>
      <div className="table-cell">{direction === "inbound" ? connectionStatus(conference) : "--"}</div>
      <div className="table-cell">
        {answered || direction === "outbound" ? (
          <>
            <button
              type="button"
              onClick={() => {
                if (licensedToBargeIn) bargeIn(id, "barge");
              }}
              className="button is-small is-outlined upgrade-dropdown"
              disabled={!online || !!currentCallData || !telnyxClient}
            >
              Barge in
              {!licensedToBargeIn && renderUpgradeTrigger("barge")}
            </button>
            &nbsp;
            <button
              type="button"
              onClick={() => {
                if (licensedToMonitor) bargeIn(id, "monitor");
              }}
              className="button is-small is-outlined upgrade-dropdown"
              disabled={!online || !!currentCallData || !telnyxClient}
            >
              Listen
              {!licensedToMonitor && renderUpgradeTrigger("monitor")}
            </button>
            &nbsp;
            <button
              type="button"
              onClick={() => {
                if (licensedToWhisper) bargeIn(id, "whisper");
              }}
              className="button is-small is-outlined upgrade-dropdown"
              disabled={!online || !!currentCallData || !telnyxClient}
            >
              Whisper
              {!licensedToWhisper && renderUpgradeTrigger("whisper")}
            </button>
            &nbsp;
          </>
        ) : (
          "--"
        )}
      </div>
    </div>
  );
};

ActiveCallRow.defaultProps = {
  member: undefined,
  clearbitData: undefined,
  telnyxClient: undefined,
  currentCallData: undefined
};

ActiveCallRow.propTypes = {
  online: PropTypes.bool.isRequired,
  bargeIn: PropTypes.func.isRequired,
  member: PropTypes.instanceOf(Object),
  telnyxClient: PropTypes.instanceOf(Object),
  clearbitData: PropTypes.instanceOf(Object),
  licensedToWhisper: PropTypes.func.isRequired,
  licensedToMonitor: PropTypes.func.isRequired,
  licensedToBargeIn: PropTypes.func.isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  conference: PropTypes.instanceOf(Object).isRequired,
  conferenceInteraction: PropTypes.instanceOf(Object).isRequired
};

export default ActiveCallRow;
