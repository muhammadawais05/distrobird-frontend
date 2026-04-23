import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";

import MembersSearch from "../../../members/membersSearch";
import Checkbox from "../../../../components/inputs/checkbox";
import RadioInput from "../../../../components/inputs/radioInput";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const memberSearchParams = { type: "for_org_members" };

const OffDutyAlerts = ({ auth, online, callableType }) => (
  <div className="input-group">
    <label className="input-label">
      <span className="label-text">Team members off-duty alerts</span>
    </label>
    <p className="input-info-text">
      Set notifications for when no agents are on duty during office hours
    </p>
    <div className="input-sub-group">
      <label className="input-label">
        <div className="toggle-block">
          <Field
            className="check"
            component={CheckboxSlider}
            label="Enable notifications"
            name="enable_off_duty_alert"
            labelClassName="toggle-text"
          />
        </div>
      </label>
      <AnimationWrapper>
        <FormSpy subscription={{ values: true }}>
          {({ values }) => (
            <>
              {values.enable_off_duty_alert ? (
                <>
                  <CollapsibleWrapper wrapperClassName="radio-button-group y-axis">
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        value="all_admins"
                        component={RadioInput}
                        className="radio-button"
                        label="Notify all admins"
                        name="send_off_duty_alert_to"
                        labelClassName="radio-button-label"
                      />
                    </div>
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        component={RadioInput}
                        className="radio-button"
                        value="specific_members"
                        name="send_off_duty_alert_to"
                        labelClassName="radio-button-label"
                        label={`Notify specific ${callableType} members`}
                      />
                    </div>
                    {values.send_off_duty_alert_to === "specific_members" ? (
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
                          name="off_duty_alert_recipient_members"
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
                          name="enable_email_off_duty_alert"
                        />
                      </div>
                      <div className="checkbox-group">
                        <Field
                          label="SMS"
                          className="checkbox"
                          component={Checkbox}
                          labelClassName="checkbox-label"
                          name="enable_sms_off_duty_alert"
                        />
                      </div>
                      <div className="checkbox-group">
                        <Field
                          label="In-app"
                          className="checkbox"
                          component={Checkbox}
                          labelClassName="checkbox-label"
                          name="enable_in_app_off_duty_alert"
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

OffDutyAlerts.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default OffDutyAlerts;
