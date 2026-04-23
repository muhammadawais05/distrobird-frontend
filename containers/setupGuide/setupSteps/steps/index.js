import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useCallback } from "react";

import Step from "./step";
import { setupSteps } from "../../../../lib/setupGuide";
import SuspenceComponent from "../../../../components/suspense";
import LineSkeleton from "../../../../components/skeletons/common/line";

const Steps = ({ auth, organizationStat }) => {
  const renderSteps = useCallback(() => {
    const createdAt = dayjs(auth.organization.attributes.created_at);
    const trialEndDate = createdAt.add(organizationStat.trial_days_count, "day");
    const trialLeft = trialEndDate.isAfter(dayjs());

    return (
      <>
        {Object.keys(setupSteps).map((stepKey) => (
          <Step
            auth={auth}
            key={stepKey}
            stepKey={stepKey}
            trialLeft={trialLeft}
            trialDaysBonus={organizationStat.trial_days_bonus}
            stepValue={organizationStat.all_setup_steps[stepKey]}
          />
        ))}
      </>
    );
  }, [auth, organizationStat.all_setup_steps, organizationStat.trial_days_bonus, organizationStat.trial_days_count]);

  const renderSkeleton = useCallback(
    () => (
      <>
        {Object.keys(setupSteps).map((step) => (
          <div key={`${step}-setup-accordion`} className="setup-accordion-item">
            <div className="setup-accordion-header">
              <p>
                <LineSkeleton width={600} height={15} />
              </p>
              <LineSkeleton width={100} height={10} />
            </div>
          </div>
        ))}
      </>
    ),
    []
  );

  return (
    <div className="set-container-item-box">
      <h3>Complete set up</h3>
      <div className="set-up-accordion">
        <SuspenceComponent
          hasData
          auth={auth}
          component={renderSteps}
          skeleton={renderSkeleton}
          data={organizationStat.all_setup_steps}
        />
      </div>
    </div>
  );
};

Steps.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Steps;
