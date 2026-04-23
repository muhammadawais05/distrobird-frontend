import { useEffect } from "react";
import PropTypes from "prop-types";

import Details from "./details";
import NextButton from "./nextButton";
import { doNothing } from "../../../../lib/object";
import getModel from "../../../../config/modelMap";
import useOrgBalance from "../../../../components/hooks/useOrgBalance";

const Power = ({
  auth,
  person,
  number,
  channel,
  sequence,
  telnyxCall,
  callCampaign,
  telnyxClient,
  sequenceItem,
  verifiedNumber,
  campaignAudience,
  createMemberStatus,
  provisionConference
}) => {
  const { hasCredit, toggleAddCredit } = useOrgBalance();

  useEffect(() => {
    if (!telnyxCall) {
      toggleAddCredit();
      if (hasCredit) {
        provisionConference({
          check_dnc: false,
          direction: "outbound",
          phone_number: channel.attributes.channel,
          campaign_audience_id: campaignAudience.id,
          source_id: (number || verifiedNumber).attributes.id,
          source_type: getModel(number ? "number" : "verifiedNumber")
        })
          .then(() => {
            const newCallParams = {
              destinationNumber: channel.attributes.channel,
              callerNumber: (number || verifiedNumber).attributes.source
            };
            telnyxClient.newCall(newCallParams);
          })
          .catch(() => {
            createMemberStatus({ call_status: "free" });
          });
      }
    }
  }, [
    number,
    hasCredit,
    telnyxCall,
    telnyxClient,
    verifiedNumber,
    toggleAddCredit,
    createMemberStatus,
    provisionConference,
    campaignAudience.id,
    channel.attributes.channel,
    campaignAudience.attributes.last_entered_at,
    campaignAudience.attributes.campaign_member_id,
    campaignAudience.attributes.campaign_template_id
  ]);

  return (
    <div className="floating-dialer-ex-details-container">
      <Details
        auth={auth}
        person={person}
        channel={channel}
        sequence={sequence}
        telnyxCall={telnyxCall}
        sequenceItem={sequenceItem}
        callCampaign={callCampaign}
      />
      {telnyxCall ? "" : <NextButton disabled text="Dialing..." onClick={doNothing} />}
    </div>
  );
};

Power.defaultProps = {
  number: undefined,
  telnyxCall: undefined,
  verifiedNumber: undefined
};

Power.propTypes = {
  number: PropTypes.instanceOf(Object),
  telnyxCall: PropTypes.instanceOf(Object),
  verifiedNumber: PropTypes.instanceOf(Object),
  createMemberStatus: PropTypes.func.isRequired,
  provisionConference: PropTypes.func.isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  channel: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  telnyxClient: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired,
  campaignAudience: PropTypes.instanceOf(Object).isRequired
};

export default Power;
