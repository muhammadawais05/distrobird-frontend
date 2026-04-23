import { useMemo, useCallback } from "react";

import {
  CREATE_SMS_STEP,
  CREATE_CALL_STEP,
  CREATE_EMAIL_STEP,
  CREATE_SMS_CAMPAIGN,
  CREATE_CALL_CAMPAIGN,
  CREATE_SEQUENCE_STEP,
  CREATE_EMAIL_CAMPAIGN
} from "../../../config/ability/constants";
import { checkMemberCan } from "../../../containers/common/can/member";

import Image from "../../image";
import FeatureUpgradeTrigger1 from "../../payment/featureUpgradeTrigger1";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";

const useSequencePermission = ({ auth, sequence }) => {
  const canAddStep = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_SEQUENCE_STEP]
      });
    }
    return false;
  }, [auth, sequence]);

  const canAddSmsStep = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_SMS_STEP]
      });
    }
    return false;
  }, [auth, sequence]);

  const smsCampaignAllowed = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_SMS_CAMPAIGN]
      });
    }
    return false;
  }, [auth, sequence]);

  const canAddEmailStep = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_EMAIL_STEP]
      });
    }
    return false;
  }, [auth, sequence]);

  const emailCampaignAllowed = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_EMAIL_CAMPAIGN]
      });
    }
    return false;
  }, [auth, sequence]);

  const canAddCallStep = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_CALL_STEP]
      });
    }
    return false;
  }, [auth, sequence]);

  const callCampaignAllowed = useMemo(() => {
    if (sequence) {
      return checkMemberCan({
        auth,
        record: sequence,
        actions: [CREATE_CALL_CAMPAIGN]
      });
    }
    return false;
  }, [auth, sequence]);

  const renderUpgradeTrigger = useCallback(
    (channel) => {
      let title;
      let permissionKey;
      let permissionValue;
      let featureKey = "channel";

      if (!canAddStep) {
        featureKey = "number_of_steps";
        permissionKey = "max_num_of_steps_per_sequence";
        title = "Upgrade to add more steps to sequence";
        permissionValue = sequence.attributes.steps_count;
      } else if (channel === "sms") {
        permissionValue = smsCampaignAllowed ? sequence.attributes.steps_count : true;
        permissionKey = canAddSmsStep ? "sms_campaigns_allowed" : "max_channel_types_allowed";
        title = canAddSmsStep ? "Upgrade to unlock sms channel for sequence" : "Upgrade to unlock more channels";
      } else if (channel === "call") {
        permissionValue = callCampaignAllowed ? sequence.attributes.steps_count : true;
        permissionKey = canAddCallStep ? "call_campaigns_allowed" : "max_channel_types_allowed";
        title = canAddCallStep ? "Upgrade to unlock call channel for sequence" : "Upgrade to unlock more channels";
      } else {
        permissionValue = emailCampaignAllowed ? sequence.attributes.steps_count : true;
        permissionKey = canAddEmailStep ? "email_campaigns_allowed" : "max_channel_types_allowed";
        title = canAddEmailStep ? "Upgrade to unlock email step for sequence" : "Upgrade to unlock more channels";
      }

      return (
        <div className="upgrade-container">
          <Image src={icons8BuyUpgradeImage} alt="" />
          <FeatureUpgradeTrigger1
            title={title}
            featureKey={featureKey}
            tooltipClassName="right"
            permissionKey={permissionKey}
            permissionValue={permissionValue}
            productKey="campaigns_and_sequences"
          />
        </div>
      );
    },
    [
      canAddStep,
      canAddSmsStep,
      canAddCallStep,
      canAddEmailStep,
      smsCampaignAllowed,
      callCampaignAllowed,
      emailCampaignAllowed,
      sequence?.attributes.steps_count
    ]
  );

  const smsAllowed = canAddStep && canAddSmsStep && smsCampaignAllowed;
  const callAllowed = canAddStep && canAddCallStep && callCampaignAllowed;
  const emailAllowed = canAddStep && canAddEmailStep && emailCampaignAllowed;

  return {
    smsAllowed,
    callAllowed,
    emailAllowed,
    renderUpgradeTrigger
  };
};

export default useSequencePermission;
