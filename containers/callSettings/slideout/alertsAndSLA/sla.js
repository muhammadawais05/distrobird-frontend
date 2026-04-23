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

const SLA = ({ auth, online, callableType }) => (
  <div className="input-group">
    <label className="input-label section-label">Service level alerts</label>
    <p className="input-info-text">
      Set a metric to base your service level on
    </p>
    <div className="input-sub-group">
      <label className="input-label" htmlFor="sla-call-receiving">
        <span className="label-text">
          Inbound calls are to be answered within
        </span>
      </label>
      <div className="static-input-group">
        <Field
          isInteger
          component={NumberInput}
          name="answer_inbound_calls_within"
          className="input-text static-right"
          validate={(value) => (value ? undefined : "Required")}
        />
        <div className="static-content right">secs</div>
      </div>
    </div>
    <div className="input-sub-group">
      <label className="input-label" htmlFor="sla-threshold">
        <span className="label-text">
          Notify admin when the service level drops below
        </span>
      </label>
      <div className="static-input-group">
        <Field
          max={100}
          component={NumberInput}
          name="service_level_minimum"
          className="input-text static-right"
          validate={(value) => (value ? undefined : "Required")}
        />
        <div className="static-content right">%</div>
      </div>
    </div>
    <div className="input-sub-group">
      <label className="input-label">
        <div className="toggle-block">
          <Field
            name="enable_sla"
            className="check"
            component={CheckboxSlider}
            label="Enable notifications"
            labelClassName="toggle-text"
          />
        </div>
      </label>
      <AnimationWrapper>
        <FormSpy subscription={{ values: true }}>
          {({ values }) => (
            <>
              {values.enable_sla ? (
                <>
                  <CollapsibleWrapper wrapperClassName="radio-button-group y-axis">
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        name="send_sla_to"
                        value="all_admins"
                        component={RadioInput}
                        className="radio-button"
                        label="Notify all admins"
                        labelClassName="radio-button-label"
                      />
                    </div>
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        name="send_sla_to"
                        component={RadioInput}
                        className="radio-button"
                        value="specific_members"
                        labelClassName="radio-button-label"
                        label={`Notify specific ${callableType} members`}
                      />
                    </div>
                    {values.send_sla_to === "specific_members" ? (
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
                          name="sla_recipient_members"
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
                          name="enable_email_sla"
                          labelClassName="checkbox-label"
                        />
                      </div>
                      <div className="checkbox-group">
                        <Field
                          label="SMS"
                          className="checkbox"
                          component={Checkbox}
                          name="enable_sms_sla"
                          labelClassName="checkbox-label"
                        />
                      </div>
                      <div className="checkbox-group">
                        <Field
                          label="In-app"
                          className="checkbox"
                          component={Checkbox}
                          name="enable_in_app_sla"
                          labelClassName="checkbox-label"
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

SLA.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default SLA;
