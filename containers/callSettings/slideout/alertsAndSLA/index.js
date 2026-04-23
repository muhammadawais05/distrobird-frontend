import PropTypes from "prop-types";
import { connect } from "react-redux";

import SLA from "./sla";
import OffDutyAlerts from "./offDutyAlerts";
import WaitTimeAlerts from "./waitTimeAlerts";
import QueueSizeAlerts from "./queueSizeAlerts";
import showTeam from "../../../../actions/teams/showTeam";

const AlertsAndSLA = ({ auth, online, callableType }) => {
  return (
    <>
      <SLA auth={auth} online={online} callableType={callableType} />
      <hr className="settings-divider" />
      <OffDutyAlerts auth={auth} online={online} callableType={callableType} />
      <hr className="settings-divider" />
      <QueueSizeAlerts
        auth={auth}
        online={online}
        callableType={callableType}
      />
      <hr className="settings-divider" />
      <WaitTimeAlerts auth={auth} online={online} callableType={callableType} />
    </>
  );
};

AlertsAndSLA.defaultProps = {
  teamMembers: undefined
};

AlertsAndSLA.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showTeam })(AlertsAndSLA);
