import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import Details from "./details";
import NextButton from "./nextButton";
import getModel from "../../../../config/modelMap";
import useOrgBalance from "../../../../components/hooks/useOrgBalance";

const Preview = ({
  auth,
  person,
  number,
  channel,
  sequence,
  telnyxCall,
  telnyxClient,
  sequenceItem,
  callCampaign,
  verifiedNumber,
  campaignAudience,
  createMemberStatus,
  provisionConference
}) => {
  const [dialing, setDialing] = useState(false);
  const { hasCredit, toggleAddCredit } = useOrgBalance();

  const dial = useCallback(() => {
    if (telnyxCall || dialing) return undefined;

    toggleAddCredit();
    if (!hasCredit) return undefined;

    setDialing(true);
    return provisionConference({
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
      })
      .finally(() => {
        setDialing(false);
      });
  }, [
    number,
    dialing,
    hasCredit,
    telnyxCall,
    telnyxClient,
    verifiedNumber,
    toggleAddCredit,
    createMemberStatus,
    provisionConference,
    campaignAudience.id,
    channel.attributes.channel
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
      {telnyxCall ? "" : <NextButton disabled={dialing} onClick={dial} text={dialing ? "Dialing..." : "Dial"} />}
    </div>
  );
};

Preview.defaultProps = {
  number: undefined,
  telnyxCall: undefined,
  verifiedNumber: undefined
};

Preview.propTypes = {
  number: PropTypes.instanceOf(Object),
  telnyxCall: PropTypes.instanceOf(Object),
  verifiedNumber: PropTypes.instanceOf(Object),
  createMemberStatus: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  provisionConference: PropTypes.func.isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  channel: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  telnyxClient: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired,
  callCampaign: PropTypes.instanceOf(Object).isRequired,
  campaignAudience: PropTypes.instanceOf(Object).isRequired
};

export default Preview;
