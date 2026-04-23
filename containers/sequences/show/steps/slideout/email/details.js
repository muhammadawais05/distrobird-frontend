import PropTypes from "prop-types";
import { connect } from "react-redux";
import arrayMutators from "final-form-arrays";
import { Field, Form } from "react-final-form";
import { useRef, useMemo, useState, useCallback } from "react";

import Delay from "../sections/delay";
import Footer from "../sections/footer";
import DailyStart from "../sections/dailyStart";
import TimeBlocks from "../sections/timeBlocks";
import {
  emailingModeOptions,
  smsOrEmailDetailsValues,
  smsOrEmailDetailsInitialValues
} from "../../../../../../lib/resourceUtil/campaign";
import Image from "../../../../../../components/image";
import { parse422Errors } from "../../../../../../lib/object";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import { checkMemberCan } from "../../../../../common/can/member";
import TextInput from "../../../../../../components/inputs/textInput";
import RadioInput from "../../../../../../components/inputs/radioInput";
import TimezoneSelect from "../../../../../../components/fields/timezoneSelect";
import CheckboxSlider from "../../../../../../components/inputs/checkboxSlider";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";
import icons8BuyUpgradeImage from "../../../../../../public/images/icons8-buy-upgrade.svg";
import { CHOOSE_MANUAL_CAMPAIGN_RUN_MODE } from "../../../../../../config/ability/constants";
import updateEmailCampaign from "../../../../../../actions/emailCampaigns/updateEmailCampaign";
import createEmailCampaign from "../../../../../../actions/emailCampaigns/createEmailCampaign";
import FeatureUpgradeTrigger1 from "../../../../../../components/payment/featureUpgradeTrigger1";

const EmailDetails = ({
  step,
  auth,
  online,
  campaign,
  sequence,
  nextStage,
  sequenceItem,
  updateStepsData,
  createEmailCampaign,
  updateEmailCampaign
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

    return (campaign ? updateEmailCampaign : createEmailCampaign)(payload)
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
                <Delay values={values} />
                <hr className="settings-divider" />
              </>
            ) : null}
            <div className="input-group">
              <label className="input-label" htmlFor="texting-mode">
                <div className="label-text">Email mode</div>
              </label>
              <div className="radio-button-group y-axis">
                {emailingModeOptions.map((option) => {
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
                            {option.toolTip ? (
                              <div className="tooltip-group">
                                <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                                <div className="tooltip-content">
                                  {option.toolTip}
                                  <div className="tooltip-content-ext" />
                                </div>
                              </div>
                            ) : null}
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
            <div>
              <a href="">
                <i className="fa fa-info-circle" /> <b>Find out more</b>
              </a>{" "}
              about daily send limits
            </div>
            <hr className="settings-divider" />
            <TimeBlocks
              auth={auth}
              online={online}
              errors={errors}
              sequenceItem={sequenceItem}
              setOfficeHour={setOfficeHour}
              availabilityText="Select preferred emailing window"
              tooltipContent="Choose the days and times to trigger the outbound emails to your contacts."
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
                label={<b>Exit from sequence if email response is received</b>}
              />
            </div>
          </section>
          <Footer submitting={submitting} disabled={hasValidationErrors || submitting || !online} />
        </form>
      )}
    />
  );
};

EmailDetails.defaultProps = {
  step: 0,
  campaign: undefined,
  sequenceItem: undefined
};

EmailDetails.propTypes = {
  step: PropTypes.number,
  online: PropTypes.bool.isRequired,
  nextStage: PropTypes.func.isRequired,
  campaign: PropTypes.instanceOf(Object),
  updateStepsData: PropTypes.func.isRequired,
  sequenceItem: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  updateEmailCampaign: PropTypes.func.isRequired,
  createEmailCampaign: PropTypes.func.isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createEmailCampaign, updateEmailCampaign })(EmailDetails);
