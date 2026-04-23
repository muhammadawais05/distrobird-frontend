import PropTypes from "prop-types";

import MeteredFees from "./meteredFees";

const meteredFeeKeys = ["email_verification", "email_enrichment", "phone_number_enrichment"];

const OtherMeteredFees = ({ auth, online, partnerId, organization }) => {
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

OtherMeteredFees.defaultProps = {
  partnerId: undefined
};

OtherMeteredFees.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default OtherMeteredFees;
