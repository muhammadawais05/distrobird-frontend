import dayjs from "dayjs";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useCallback } from "react";

import SuspenceComponent from "../../../components/suspense";
import useAppName from "../../../components/hooks/useAppName";
import LineSkeleton from "../../../components/skeletons/common/line";

const TrialDays = ({ auth, organizationStat }) => {
  const appName = useAppName();

  const renderTrialDays = useCallback(() => {
    const createdAt = dayjs(auth.organization.attributes.created_at);
    const trialEndDate = createdAt.add(organizationStat.trial_days_count, "day");

    if (trialEndDate.isBefore(dayjs())) {
      return (
        <div className="setup-template-notification">
          <p className="setup-txt">{`Complete the steps below to explore all the features ${appName} offers.`}</p>
        </div>
      );
    }

    let text = "";
    let diff = trialEndDate.diff(dayjs(), "days", true);
    const total = Object.keys(organizationStat.all_setup_steps).length * organizationStat.trial_days_bonus;
    const percent = Math.round(
      ((organizationStat.trial_days_count - organizationStat.min_trial_period) / total) * 100.0
    );

    if (diff > 1) {
      text = (
        <p className="setup-txt">
          You have <strong>{pluralize("day", Math.ceil(diff), true)} left</strong> of your{" "}
          <strong>{pluralize("day", organizationStat.trial_days_count, true)} free trial</strong> to explore all the
          features {appName} has to offer. Complete the activation steps below to earn up to{" "}
          <strong>{total} additional trial days</strong>.
        </p>
      );
    } else {
      diff = trialEndDate.diff(dayjs(), "hours", true);
      if (diff > 1) {
        text = (
          <p className="setup-txt">
            You have <strong>{pluralize("hour", Math.ceil(diff), true)} left</strong> of your{" "}
            <strong>{pluralize("day", organizationStat.trial_days_count, true)} free trial</strong> to explore all the
            features {appName} has to offer. Complete the activation steps below to earn up to{" "}
            <strong>{total} additional trial days</strong>.
          </p>
        );
      } else {
        diff = trialEndDate.diff(dayjs(), "seconds", true);
        text = (
          <p className="setup-txt">
            You have <strong>{pluralize("second", Math.ceil(diff), true)} left</strong> of your{" "}
            <strong>{pluralize("day", organizationStat.trial_days_count, true)} free trial</strong> to explore all the
            features {appName} has to offer. Complete the activation steps below to earn up to{" "}
            <strong>{total} additional trial days</strong>.
          </p>
        );
      }
    }

    return (
      <>
        <div className="setup-template-notification">{text}</div>
        <br />
        <div className="set-progress-container">
          <div className="c-progress-bar">
            <div className="c-progress-bar-meter" style={{ width: `${percent}%` }} />
          </div>

          <span>{`${
            organizationStat.trial_days_count - organizationStat.min_trial_period
          } of ${total} days earned`}</span>
        </div>
      </>
    );
  }, [
    organizationStat.all_setup_steps,
    organizationStat.trial_days_bonus,
    organizationStat.trial_days_count,
    auth?.organization?.attributes?.created_at
  ]);

  const renderSkeleton = useCallback(
    () => (
      <>
        <div className="setup-template-notification">
          <p className="setup-txt">
            <LineSkeleton width="100%" height={18} />
            <LineSkeleton width="45%" height={18} />
          </p>
        </div>
        <br />
        <div className="set-progress-container">
          <div className="c-progress-bar" />

          <LineSkeleton width="40%" height={14} />
        </div>
      </>
    ),
    []
  );

  return (
    <SuspenceComponent
      hasData
      auth={auth}
      skeleton={renderSkeleton}
      component={renderTrialDays}
      data={organizationStat.all_setup_steps}
    />
  );
};

TrialDays.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default TrialDays;
