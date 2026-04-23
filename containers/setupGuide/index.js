import PropTypes from "prop-types";

import Header from "./header";
import SetupSteps from "./setupSteps";
import TodaysStats from "./todaysStats";
import WelcomeModal from "../welcomeModal/";

const SetupGuide = ({ auth, online, organizationStat }) => {
  return (
    <>
      <WelcomeModal auth={auth} online={online} />
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} />
        <section className="dashboard-body">
          <section className="setup-wrapper">
            <div className="set-container">
              <SetupSteps auth={auth} organizationStat={organizationStat} />
              <TodaysStats auth={auth} online={online} />
            </div>
          </section>
        </section>
      </section>
    </>
  );
};

SetupGuide.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default SetupGuide;
