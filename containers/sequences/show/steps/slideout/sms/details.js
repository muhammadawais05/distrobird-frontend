import PropTypes from "prop-types";
import { connect } from "react-redux";
import arrayMutators from "final-form-arrays";
import { Field, Form } from "react-final-form";
import { useRef, useMemo, useState, useCallback } from "react";

import Delay from "../sections/delay";
import Footer from "../sections/footer";
import Attribution from "./attribution";
import DailyStart from "../sections/dailyStart";
import TimeBlocks from "../sections/timeBlocks";
// todo clean up functions in this file
import {
  textingModeOptions,
  smsOrEmailDetailsValues,
  smsOrEmailDetailsInitialValues
} from "../../../../../../lib/resourceUtil/campaign";
import Image from "../../../../../../components/image";
import { parse422Errors } from "../../../../../../lib/object";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import { checkMemberCan } from "../../../../../common/can/member";
import TextInput from "../../../../../../components/inputs/textInput";
import RadioInput from "../../../../../../components/inputs/radioInput";
import CheckboxSlider from "../../../../../../components/inputs/checkboxSlider";
import TimezoneSelect from "../../../../../../components/fields/timezoneSelect";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";
import updateSmsCampaign from "../../../../../../actions/smsCampaigns/updateSmsCampaign";
import createSmsCampaign from "../../../../../../actions/smsCampaigns/createSmsCampaign";
import icons8BuyUpgradeImage from "../../../../../../public/images/icons8-buy-upgrade.svg";
import { CHOOSE_MANUAL_CAMPAIGN_RUN_MODE } from "../../../../../../config/ability/constants";
import FeatureUpgradeTrigger1 from "../../../../../../components/payment/featureUpgradeTrigger1";

// TODO
// 1. build props for different stages... split up stage code... dont send all props to all stages
// 2. on create/update... update swr
// 3. get each stage to load additional data that table might not have..
// 4. We need to rename numberables to sourceables across the board...
// 5. Ask Faith for how he renders user image or name icon.. similar to person

// 1. single source of truth / premature calculations or doing it in the wrong place
// 2. linter and especially deps .. react must be in scope
// 3. creating unnecessary variables

const SmsDetails = ({
  step,
  auth,
  online,
  campaign,
  sequence,
  nextStage,
  sequenceItem,
  updateStepsData,
  createSmsCampaign,
  updateSmsCampaign
}) => {
  const [error, setError] = useState(null);
  const [officeHour, setOfficeHour] = useState(null);

  const manualRunModeAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_MANUAL_CAMPAIGN_RUN_MODE]
    });
  }, [auth]);

  const renderUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        featureKey="campaign_run_mode"
        productKey="campaigns_and_sequences"
        permissionKey="manual_run_mode_allowed"
        title="Upgrade to unlock manual campaign run mode"
      />
    ),
    []
  );

  const initialValues = useRef(smsOrEmailDetailsInitialValues(auth, campaign, sequenceItem, officeHour));

  const onSubmit = (values) => {
    if (!online) return undefined;

    const payload = smsOrEmailDetailsValues(values, campaign, sequence);

    return (campaign ? updateSmsCampaign : createSmsCampaign)(payload)
      .then((res) => {
        updateStepsData(res, Object.keys(res.sequence_item)[0]);
        nextStage();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <Form
      onSubmit={onSubmit}
      mutators={{ ...arrayMutators }}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ errors, values, submitting, handleSubmit, hasValidationErrors }) => (
        <form className="inner" noValidate="" onSubmit={handleSubmit}>
          {error && <p className="error-toast">{error?.detail}</p>}
          <section className="form-body">
            <div className="input-group">
              <label className="input-label" htmlFor="texting-mode">
                <div className="label-text">Title</div>
              </label>
              <Field
                name="title"
                component={TextInput}
                className="input-text"
                validate={(value) => (value ? undefined : "Title is required")}
              />
            </div>
            <hr className="settings-divider" />
            {step > 1 ? (
              <>
                <Delay />
                <hr className="settings-divider" />
              </>
            ) : null}
            <div className="input-group">
              <label className="input-label" htmlFor="texting-mode">
                <div className="label-text">Texting mode</div>
              </label>
              <div className="radio-button-group y-axis">
                {textingModeOptions.map((option) => {
                  const disabled = option.value === "manual" && !manualRunModeAllowed;
                  return (
                    <div className="radio-button-wrapper" key={option.value}>
                      <Field
                        type="radio"
                        name="run_mode"
                        disabled={disabled}
                        value={option.value}
                        component={RadioInput}
                        className="radio-button"
                        renderLabel={(onLabelClick) => (
                          <label
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onLabelClick();
                            }}
                            className="radio-button-label has-tooltip upgrade-dropdown"
                          >
                            <span className={disabled ? "opacity-h" : ""}>{option.label}</span>
                            {disabled && (
                              <div className="upgrade-container">
                                <Image alt="" src={icons8BuyUpgradeImage} />
                                {renderUpgradeTrigger()}
                              </div>
                            )}
                            <div className="tooltip-group">
                              <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                              <div className="tooltip-content">
                                {option.toolTip}
                                <div className="tooltip-content-ext" />
                              </div>
                            </div>
                          </label>
                        )}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <hr className="settings-divider" />
            <DailyStart auth={auth} values={values} />
            <hr className="settings-divider" />
            <TimeBlocks
              auth={auth}
              online={online}
              errors={errors}
              sequenceItem={sequenceItem}
              setOfficeHour={setOfficeHour}
              availabilityText="Select preferred texting window"
              tooltipContent="Choose the days and times to trigger the outbound texts to your contacts."
            />
            {values.window === "specific_hours" && (
              <div className="input-group">
                <TimezoneSelect name="timezone" />
              </div>
            )}
            <hr className="settings-divider" />
            <div className="input-group">
              <Field
                className="check"
                name="exit_on_response"
                component={CheckboxSlider}
                labelClassName="toggle-text"
                label={<b>Exit from sequence if sms response is received</b>}
              />
            </div>
            <hr className="settings-divider" />
            <Attribution />
          </section>
          <Footer disabled={hasValidationErrors || submitting || !online} />
        </form>
      )}
    />
  );
};

SmsDetails.defaultProps = {
  step: 0,
  campaign: undefined,
  sequenceItem: undefined
};

SmsDetails.propTypes = {
  step: PropTypes.number,
  online: PropTypes.bool.isRequired,
  nextStage: PropTypes.func.isRequired,
  campaign: PropTypes.instanceOf(Object),
  updateStepsData: PropTypes.func.isRequired,
  sequenceItem: PropTypes.instanceOf(Object),
  updateSmsCampaign: PropTypes.func.isRequired,
  createSmsCampaign: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createSmsCampaign, updateSmsCampaign })(SmsDetails);
