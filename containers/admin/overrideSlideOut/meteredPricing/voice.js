import PropTypes from "prop-types";

import MeteredFees from "./meteredFees";

const meteredFeeKeys = ["inbound_call", "outbound_call", "call_transcription", "call_recording"];

const Voice = ({ auth, online, partnerId, organization }) => {
  return (
    <MeteredFees
      auth={auth}
      online={online}
      partnerId={partnerId}
      organization={organization}
      meteredFeeKeys={meteredFeeKeys}
    />
  );
};

Voice.defaultProps = {
  partnerId: undefined
};

Voice.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default Voice;
