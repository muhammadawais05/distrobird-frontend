import PropTypes from "prop-types";

import Steps from "./steps";
import TrialDays from "./trialDays";

const SetupSteps = ({ auth, organizationStat }) => {
  return (
    <div className="set-container-item">
      <TrialDays auth={auth} organizationStat={organizationStat} />
      <Steps auth={auth} organizationStat={organizationStat} />
    </div>
  );
};

SetupSteps.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default SetupSteps;
