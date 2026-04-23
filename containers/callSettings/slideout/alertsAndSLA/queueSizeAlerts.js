import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";

import MembersSearch from "../../../members/membersSearch";
import Checkbox from "../../../../components/inputs/checkbox";
import RadioInput from "../../../../components/inputs/radioInput";
import NumberInput from "../../../../components/inputs/numberInput";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const memberSearchParams = { type: "for_org_members" };

const QueueSizeAlerts = ({ online, auth, callableType }) => (
  <div className="input-group">
    <label className="input-label">
      <span className="label-text">Call queue size alerts</span>
    </label>
    <p className="input-info-text">
      Set a threshold to alert admins when call queue gets to a certain size
    </p>
    <div className="input-sub-group">
      <label className="input-label">
        Notify admin when callers in the queue exceed
      </label>
      <div className="static-input-group">
        <Field
          isInteger
          component={NumberInput}
          name="queue_size_alert_threshold"
          className="input-text static-right"
          validate={(value) => (value ? undefined : "Required")}
        />
        <div className="static-content right">callers</div>
      </div>
    </div>
    <div className="input-sub-group">
      <label className="input-label">
        <div className="toggle-block">
          <Field
            className="check"
            component={CheckboxSlider}
            labelClassName="toggle-text"
            label="Enable notifications"
            name="enable_queue_size_alert"
          />
        </div>
      </label>
      <AnimationWrapper>
        <FormSpy subscription={{ values: true }}>
          {({ values }) => (
            <>
              {values.enable_queue_size_alert ? (
                <>
                  <CollapsibleWrapper wrapperClassName="radio-button-group y-axis">
                    <div className="radio-button-wrapper">
                      <Field
                        component={RadioInput}
                        type="radio"
                        value="all_admins"
                        className="radio-button"
                        label="Notify all admins"
                        name="send_queue_size_alert_to"
                        labelClassName="radio-button-label"
                      />
                    </div>
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        component={RadioInput}
                        value="specific_members"
                        className="radio-button"
                        name="send_queue_size_alert_to"
                        labelClassName="radio-button-label"
                        label={`Notify specific ${callableType} members`}
                      />
                    </div>
                    {values.send_queue_size_alert_to === "specific_members" ? (
                      <CollapsibleWrapper wrapperClassName="input-sub-group offset">
                        <Field
                          multi
                          clearable
                          searchable
                          auth={auth}
                          cacheOptions
                          online={online}
                          className="select-option"
                          component={MembersSearch}
                          params={memberSearchParams}
                          name="queue_size_alert_recipient_members"
                          validate={(selected) =>
                            selected?.length ? undefined : "Required"
                          }
                        />
                      </CollapsibleWrapper>
                    ) : (
                      ""
                    )}
                  </CollapsibleWrapper>
                  <CollapsibleWrapper wrapperClassName="input-sub-group">
                    <label className="input-label">
                      <span className="label-text">
                        Notification preferences
                      </span>
                    </label>
                    <div className="checkbox-group-wrapper is-flex">
                      <div className="checkbox-group">
                        <Field
                          label="Email"
                          className="checkbox"
                          component={Checkbox}
                          labelClassName="checkbox-label"
                          name="enable_email_queue_size_alert"
                        />
                      </div>
                      <div className="checkbox-group">
                        <Field
                          label="SMS"
                          className="checkbox"
                          component={Checkbox}
                          labelClassName="checkbox-label"
                          name="enable_sms_queue_size_alert"
                        />
                      </div>
                      <div className="checkbox-group">
                        <Field
                          label="In-app"
                          className="checkbox"
                          component={Checkbox}
                          labelClassName="checkbox-label"
                          name="enable_in_app_queue_size_alert"
                        />
                      </div>
                    </div>
                  </CollapsibleWrapper>
                </>
              ) : (
                ""
              )}
            </>
          )}
        </FormSpy>
      </AnimationWrapper>
    </div>
  </div>
);

QueueSizeAlerts.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default QueueSizeAlerts;
