import PropTypes from "prop-types";
import { useMemo } from "react";

import { getModelName } from "../../../../config/modelMap";
import { numberWithCommas2 } from "../../../../lib/number";

const stats = {
  sent: { label: "Sent", key: "sent_count" },
  dialed: { label: "Dialed", key: "sent_count" },
  failed: { label: "Failed", key: "failed_count" },
  exited: { label: "Finished", key: "exited_count" },
  bounced: { label: "Bounced", key: "bounced_count" },
  replied: { label: "Replied", key: "replied_count" },
  opted_out: { label: "Opt-outs", key: "opted_out_count" },
  no_email: { label: "No email", key: "missing_channel_count" },
  entered: { label: "Entered", key: "campaign_audiences_count" },
  no_phone_number: { label: "No phone number", key: "missing_channel_count" }
};

const statKeys = {
  call_campaign: ["entered", "dialed", "exited", "no_phone_number"],
  sms_campaign: ["entered", "sent", "failed", "exited", "replied", "no_phone_number"],
  email_campaign: ["entered", "sent", "failed", "bounced", "opted_out", "exited", "replied", "no_email"]
};

const SequenceItemStats = ({ campaign, sequenceItem }) => {
  const campaignStatKeys = useMemo(() => {
    return statKeys[getModelName(sequenceItem.attributes.itemable_type)];
  }, [sequenceItem.attributes.itemable_type]);

  return (
    <div className="campaign-stats-wrapper">
      <div className="level">
        {campaignStatKeys.map((key) => (
          <div key={key} className="level-item campaign-stats">
            <div className="stat-number">{numberWithCommas2(campaign.attributes[stats[key].key])}</div>
            <div className="stat-type">{stats[key].label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

SequenceItemStats.propTypes = {
  campaign: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired
};

export default SequenceItemStats;
