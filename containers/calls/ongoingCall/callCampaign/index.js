import PropTypes from "prop-types";
import { connect } from "react-redux";

import Power from "./power";
import Preview from "./preview";
import createMemberStatus from "../../../../actions/memberStatuses/createMemberStatus";

const CallCampaign = ({
  auth,
  person,
  number,
  channel,
  sequence,
  telnyxCall,
  telnyxClient,
  callCampaign,
  sequenceItem,
  verifiedNumber,
  campaignAudience,
  createMemberStatus,
  provisionConference
}) => {
  const Component = callCampaign.attributes.run_mode === "manual" ? Preview : Power;

  return (
    <Component
      auth={auth}
      person={person}
      number={number}
      channel={channel}
      sequence={sequence}
      telnyxCall={telnyxCall}
      telnyxClient={telnyxClient}
      sequenceItem={sequenceItem}
      callCampaign={callCampaign}
      verifiedNumber={verifiedNumber}
      campaignAudience={campaignAudience}
      createMemberStatus={createMemberStatus}
      provisionConference={provisionConference}
    />
  );
};

CallCampaign.defaultProps = {
  number: undefined,
  telnyxCall: undefined,
  verifiedNumber: undefined
};

CallCampaign.propTypes = {
  number: PropTypes.instanceOf(Object),
  telnyxCall: PropTypes.instanceOf(Object),
  verifiedNumber: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  createMemberStatus: PropTypes.func.isRequired,
  provisionConference: PropTypes.func.isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  channel: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  callCampaign: PropTypes.instanceOf(Object).isRequired,
  telnyxClient: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired,
  campaignAudience: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createMemberStatus })(CallCampaign);
