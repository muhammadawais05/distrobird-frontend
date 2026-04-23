import PropTypes from "prop-types";
import { useState } from "react";

import ShowPartner from "./show";

const PartnerWrapper = ({ online, auth }) => {
  const [partner, setPartner] = useState();

  return <ShowPartner auth={auth} online={online} partner={partner} setPartner={setPartner} />;
};

PartnerWrapper.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default PartnerWrapper;
