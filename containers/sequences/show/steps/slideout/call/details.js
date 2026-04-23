import PropTypes from "prop-types";
import { connect } from "react-redux";
import arrayMutators from "final-form-arrays";
import { Field, Form } from "react-final-form";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Delay from "../sections/delay";
import Footer from "../sections/footer";
import DailyStart from "../sections/dailyStart";
import TimeBlocks from "../sections/timeBlocks";
import {
  callDetailsValues,
  callingModeOptions,
  autoCallingModeOptions,
  callDetailsInitialValues
} from "../../../../../../lib/resourceUtil/campaign";
import Image from "../../../../../../components/image";
import DistroModal from "../../../../../../components/modal";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import { checkMemberCan } from "../../../../../common/can/member";
import TextInput from "../../../../../../components/inputs/textInput";
import RadioInput from "../../../../../../components/inputs/radioInput";
import OnFormFieldChange from "../../../../../../components/onFormFieldChange";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";
import TimezoneSelect from "../../../../../../components/fields/timezoneSelect";
import CheckboxSlider from "../../../../../../components/inputs/checkboxSlider";
import { CHOOSE_POWER_DIALING } from "../../../../../../config/ability/constants";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
import CallDispositionCreateModal from "../../../../../callDispositions/createModal";
import SelectInput from "../../../../../../components/inputs/selectInput/selectInput";
import showCallCampaign from "../../../../../../actions/callCampaigns/showCallCampaign";
import icons8BuyUpgradeImage from "../../../../../../public/images/icons8-buy-upgrade.svg";
import updateCallCampaign from "../../../../../../actions/callCampaigns/updateCallCampaign";
import CallDispositionsSearch from "../../../../../callDispositions/callDispositionsSearch";
import createCallCampaign from "../../../../../../actions/callCampaigns/createCallCampaign";
import FeatureUpgradeTrigger1 from "../../../../../../components/payment/featureUpgradeTrigger1";

const CALL_DISPOSITION_PARAMS = { type: "for_like_disposition" };

const CallDetails = ({
  auth,
  step,
  online,
  campaign,
  sequence,
  nextStage,
  sequenceItem,
  updateStepsData,
  showCallCampaign,
  createCallCampaign,
  updateCallCampaign
}) => {
  const finalForm = useRef();

  const [error, setError] = useState(null);
  const [officeHour, setOfficeHour] = useState(null);
  const [showDispositionModal, setShowDispositionModal] = useState(false);
  const [fetchedCallDispositions, setFetchedCallDispositions] = useState(false);

  const powerDialingAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_POWER_DIALING]
    });
  }, [auth]);

  // const previewDialingAllowed = useMemo(() => {
  //   return checkMemberCan({
  //     auth,
  //     permissionType: "license",
  //     actions: [CHOOSE_PREVIEW_DIALING]
  //   });
  // }, [auth]);

  // const predictiveDialingAllowed = useMemo(() => {
  //   return checkMemberCan({
  //     auth,
  //     permissionType: "license",
  //     actions: [CHOOSE_PREDICTIVE_DIALING]
  //   });
  // }, [auth]);

  const renderAutoRunModeUpgradeTrigger = useCallback(
    (permissionKey, desc) => (
      <FeatureUpgradeTrigger1
        permissionValue
        productKey="voice"
        featureKey="campaign_dialer"
        permissionKey={permissionKey}
        title={`Upgrade to unlock ${desc}`}
      />
    ),
    []
  );

  const toggleShowDispositionModal = () => setShowDispositionModal(!showDispositionModal);

  const afterCreateCallDisposition = (res) => {
    const callDisposition = Object.values(res.call_disposition)[0];
    finalForm.current.change("call_disposition_ids", [
      ...finalForm.current.getState().values.call_disposition_ids,
      {
        value: callDisposition.id,
        label: callDisposition.attributes.disposition
      }
    ]);
  };

  const initialValues = useRef(callDetailsInitialValues(auth, campaign, sequenceItem, officeHour));

  useEffect(() => {
    if (!online || fetchedCallDispositions) return;

    if (campaign) {
      showCallCampaign({
        id: campaign.id,
        type: "for_call_campaign_dispositions"
      }).then((response) => {
        setFetchedCallDispositions(true);
        const callCampaign = Object.values(response.call_campaign)[0];
        finalForm.current.change(
          "call_disposition_ids",
          callCampaign.attributes.call_disposition_ids.map((callDispositionId) => {
            const { id, attributes } = response.call_disposition[callDispositionId];
            return {
              value: id,
              label: attributes.disposition
            };
          })
        );
        finalForm.current.change(
          "exit_call_disposition_ids",
          callCampaign.attributes.exit_call_disposition_ids.map((callDispositionId) => {
            const { id, attributes } = response.call_disposition[callDispositionId];
            return {
              value: id,
              label: attributes.disposition
            };
          })
        );
      });
    } else {
      setFetchedCallDispositions(true);
      finalForm.current.change("call_disposition_ids", []);
    }
  }, [online, campaign, showCallCampaign, fetchedCallDispositions]);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const payload = callDetailsValues(values, campaign, sequence);

    dispatchOtherReplay(onSubmit, values);
    return (campaign ? updateCallCampaign : createCallCampaign)(payload)
      .then((res) => {
        updateStepsData(res, Object.keys(res.sequence_item)[0]);
        nextStage();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const renderDispositionModal = () => {
    return (
      <DistroModal
        open={showDispositionModal}
        closeModal={toggleShowDispositionModal}
        modalClass="add-disposition-modal relay-modal"
      >
        <CallDispositionCreateModal
          auth={auth}
          online={online}
          onCloseModal={toggleShowDispositionModal}
          handleCreateCallDisposition={afterCreateCallDisposition}
        />
      </DistroModal>
    );
  };

  return (
    <>
      {renderDispositionModal()}
      <Form
        onSubmit={onSubmit}
        mutators={{ ...arrayMutators }}
        subscription={FORM_WITH_VALUES}
        initialValues={initialValues.current}
        render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <form className="inner" noValidate="" onSubmit={handleSubmit}>
              {error && <p className="error-toast">{error?.detail}</p>}
              <section className="form-body">
                <div className="input-group">
                  <label className="input-label">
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
                {step > 1 && (
                  <>
                    <Delay values={values} />
                    <hr className="settings-divider" />
                  </>
                )}
                <div className="input-group">
                  <label className="input-label">
                    <div className="label-text">Dialing mode</div>
                  </label>
                  <div className="radio-button-group y-axis">
                    <Field name="run_mode" options={callingModeOptions} component={SelectInput} />
                    {values.run_mode?.value === "auto" ? (
                      <div className="input-sub-group input-sub-group-space singline ">
                        {autoCallingModeOptions.map((option) => {
                          const disabled =
                            (option.value === "power_dialing" && !powerDialingAllowed) ||
                            option.value === "predictive_dialing";
                          // (option.value === "predictive_dialing" && !predictiveDialingAllowed)
                          return (
                            <div key={option.value} className="radio-button-wrapper">
                              <Field
                                type="radio"
                                disabled={disabled}
                                value={option.value}
                                name="auto_dial_mode"
                                component={RadioInput}
                                className="radio-button"
                                validate={(value) => (value ? undefined : "required")}
                                renderLabel={(onLabelClick) => (
                                  <label
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      if (!option.disabled) onLabelClick();
                                    }}
                                    className="radio-button-label has-tooltip upgrade-dropdown"
                                  >
                                    <span className={disabled ? "opacity-h" : ""}>{option.label}</span>
                                    {option.value === "power_dialing" && !powerDialingAllowed && (
                                      <div className="upgrade-container">
                                        <Image alt="" src={icons8BuyUpgradeImage} />
                                        {renderAutoRunModeUpgradeTrigger(
                                          `${option.value.split("_")[0]}_dialer_allowed`,
                                          option.value.split("_").join(" ")
                                        )}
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
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <hr className="settings-divider" />
                <div className="input-group">
                  <div className="full-width">
                    <div
                      className="dropdown-trigger disposition-link-container"
                      aria-haspopup="true"
                      aria-controls="dropdown-menu4"
                    >
                      <div>
                        <b>Disposition</b>
                      </div>
                      <a onClick={toggleShowDispositionModal}>
                        <b>Create new disposition</b>
                      </a>
                    </div>
                  </div>
                  <Field
                    multi
                    usePortal
                    searchable
                    auth={auth}
                    cacheOptions
                    online={online}
                    className="input-select"
                    name="call_disposition_ids"
                    params={CALL_DISPOSITION_PARAMS}
                    loading={!fetchedCallDispositions}
                    component={CallDispositionsSearch}
                    placeholder="Search call dispositions"
                    validate={(val) => (val?.length ? undefined : "Required")}
                  />
                </div>
                <hr className="settings-divider" />
                <DailyStart auth={auth} values={values} />
                <hr className="settings-divider" />
                {/* <div className="input-group">
                  <Field
                    className="check"
                    component={CheckboxSlider}
                    labelClassName="toggle-text"
                    name="hide_inbound_calls_from_reps"
                    label={<b>Hide inbound calls from Reps in an active outbound campaign</b>}
                  />
                </div>
                <hr className="settings-divider" /> */}
                <TimeBlocks
                  auth={auth}
                  online={online}
                  errors={errors}
                  sequenceItem={sequenceItem}
                  setOfficeHour={setOfficeHour}
                  availabilityText="Select preferred call window"
                  tooltipContent="Choose the days and times to trigger the outbound calls to your contacts."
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
                    label={<b>Exit from sequence based on call disposition(s)</b>}
                  />
                </div>
                {values.exit_on_response && (
                  <div className="input-group">
                    <div className="full-width">
                      <div
                        aria-haspopup="true"
                        aria-controls="dropdown-menu4"
                        className="dropdown-trigger disposition-link-container"
                      >
                        <div>Choose disposition(s) for exiting from sequence</div>
                      </div>
                    </div>
                    <Field
                      multi
                      usePortal
                      component={SelectInput}
                      className="input-select"
                      name="exit_call_disposition_ids"
                      options={values.call_disposition_ids}
                      placeholder="Select call disposition(s)"
                      validate={(val) => (val?.length ? undefined : "Required")}
                    />
                  </div>
                )}
              </section>
              <Footer submitting={submitting} disabled={hasValidationErrors || submitting || !online} />
              <OnFormFieldChange
                field="call_disposition_ids"
                onChange={(value) => {
                  const obj = {};
                  const exitDispositions = [];
                  (value || []).forEach((val) => {
                    obj[val.value] = val;
                  });
                  (values.exit_call_disposition_ids || []).forEach((val) => {
                    if (obj[val.value]) exitDispositions.push(val);
                  });
                  form.change("exit_call_disposition_ids", exitDispositions);
                }}
              />
            </form>
          );
        }}
      />
    </>
  );
};

CallDetails.defaultProps = {
  step: 0,
  campaign: undefined,
  sequenceItem: undefined
};

CallDetails.propTypes = {
  step: PropTypes.number,
  online: PropTypes.bool.isRequired,
  nextStage: PropTypes.func.isRequired,
  campaign: PropTypes.instanceOf(Object),
  updateStepsData: PropTypes.func.isRequired,
  sequenceItem: PropTypes.instanceOf(Object),
  showCallCampaign: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createCallCampaign: PropTypes.func.isRequired,
  updateCallCampaign: PropTypes.func.isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  showCallCampaign,
  createCallCampaign,
  updateCallCampaign
})(CallDetails);
