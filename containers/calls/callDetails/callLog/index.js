import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useCallback } from "react";
import arrayMutators from "final-form-arrays";

import Notes from "./notes";
import Purpose from "./purpose";
import Outcome from "./outcome";
import Playbook from "./playbook";
import {
  outcomeTypesObj,
  callbackTypesObj,
  callSentimentsObj,
  connectionStatusesObj,
  campaignCallbackTypesObj
} from "../../../../lib/callUtil";
import Sentiment from "./sentiment";
import ConnectionStatus from "./connectionStatus";
import AfterCallActions from "./afterCallActions";
import { checkMemberCan } from "../../../common/can/member";
import { dispatchOtherReplay } from "../../../../lib/object";
import { FORM_WITH_DIRTY_VALUES } from "../../../../config/form";
import { LOG_CALL_SENTIMENT } from "../../../../config/ability/constants";
import updateConference from "../../../../actions/conferences/updateConference";

const sentimentActions = [LOG_CALL_SENTIMENT];

const CallLogForm = ({
  auth,
  online,
  afterSave,
  conference,
  callCampaign,
  callPurposes,
  callDisposition,
  campaignAudience,
  updateConference
}) => {
  const finalForm = useRef();

  const canLogCallSentiment = checkMemberCan({
    auth,
    actions: sentimentActions
  });

  const getInitialValues = useCallback(() => {
    const obj = {};
    obj.playbook_fields = [];
    obj.note = conference.attributes.note;
    obj.purposes = callPurposes.map((cp) => ({
      value: cp.id,
      label: cp.attributes.purpose
    }));
    obj.sentiment = callSentimentsObj[conference.attributes.sentiment];
    obj.connection = connectionStatusesObj[conference.attributes.connection];

    if (callDisposition) {
      obj.outcome_type = outcomeTypesObj[callDisposition.attributes.outcome_type];
      obj.disposition = {
        value: callDisposition.id,
        label: callDisposition.attributes.disposition
      };
    }

    if (conference.attributes.callback_at) {
      obj.schedule_call_back = true;
      obj.callback_at = new Date(conference.attributes.callback_at);
      obj.agent_callback = callbackTypesObj[conference.attributes.agent_callback];
    } else {
      obj.agent_callback = callbackTypesObj.agent_scheduled_personal_callback;
    }

    if (callCampaign) {
      if (campaignCallbackTypesObj[conference.attributes.agent_callback]) {
        obj.schedule_call_back = true;
        obj.agent_callback = campaignCallbackTypesObj[conference.attributes.agent_callback];
      } else {
        obj.agent_callback = campaignCallbackTypesObj.agent_scheduled_personal_campaign_callback;
      }

      const labels = {};
      obj.campaign_call = true;
      (conference.attributes.playbook_fields || []).forEach((field) => {
        labels[field.label] = field;
      });
      callCampaign.attributes.playbook_fields.forEach((playbookField) => {
        if (playbookField.disabled) return;
        const field = {
          ...playbookField,
          ...(labels[playbookField.label] || {})
        };
        if (field.answer !== null && field.answer !== undefined && playbookField.field_type === "select") {
          field.answer = { value: field.answer };
        }
        obj.playbook_fields.push(field);
      });
    }
    return obj;
  }, [
    callPurposes,
    callCampaign,
    callDisposition,
    conference.attributes.note,
    conference.attributes.sentiment,
    conference.attributes.connection,
    conference.attributes.callback_at,
    conference.attributes.agent_callback,
    conference.attributes.playbook_fields
  ]);

  const initialValues = useRef(getInitialValues());

  const finalValues = useCallback(
    (values) => {
      const obj = {
        id: conference.id,
        type: "for_slideout",
        log_status: "fully_logged"
      };
      obj.playbook_fields = values.playbook_fields.map((field) => {
        const playbookField = { ...field };
        if (playbookField.field_type === "select") playbookField.answer = playbookField.answer?.value;

        return playbookField;
      });
      if (values.schedule_call_back) {
        if (callCampaign) {
          obj.callback_at = null;
        } else {
          obj.callback_at = dayjs(
            Array.isArray(values.callback_at) ? values.callback_at[0] : values.callback_at
          ).format("YYYY-MM-DD HH:mm");
        }
        obj.agent_callback = values.agent_callback.value;
      } else {
        obj.callback_at = null;
        obj.agent_callback = "no_agent_callback";
      }
      obj.note = values.note || null;
      obj.call_purpose_ids = (values.purposes || []).map(({ value }) => value);
      obj.sentiment = values.sentiment?.sentiment?.toLowerCase() || null;
      obj.call_disposition_id = values.disposition.value;
      obj.connection = values.connection.value;
      return obj;
    },
    [callCampaign, conference.id]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = finalValues(values);

      return updateConference(data, true)
        .then((res) => {
          afterSave(res);
          finalForm.current.initialize(values);
        })
        .catch();
    },
    [online, afterSave, finalValues, updateConference]
  );

  return (
    <Form
      onSubmit={onSubmit}
      mutators={{ ...arrayMutators }}
      initialValues={initialValues.current}
      subscription={FORM_WITH_DIRTY_VALUES}
      render={({ form, dirty, values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <>
            <div className="calls-slideout-body call-disposition is-active">
              <div className="call-disposition-block">
                <ConnectionStatus values={values} formChange={change} />
              </div>
              {conference.attributes.call_campaign_id || values.connection?.value !== "connected" ? null : (
                <div className="call-disposition-block">
                  <Purpose auth={auth} online={online} />
                </div>
              )}
              {values.connection ? (
                <Outcome
                  auth={auth}
                  online={online}
                  values={values}
                  formChange={change}
                  conference={conference}
                  callCampaign={callCampaign}
                />
              ) : null}
              <div className="call-disposition-block">
                <Notes />
              </div>
              {canLogCallSentiment && values.connection?.value === "connected" && (
                <div className="call-disposition-block">
                  <Sentiment values={values} formChange={change} />
                </div>
              )}
              {campaignAudience?.attributes?.status !== "exited" && (
                <div className="call-disposition-block">
                  <AfterCallActions values={values} />
                </div>
              )}
              {values.playbook_fields.length ? (
                <div className="call-disposition-block">
                  <Playbook />
                </div>
              ) : null}
            </div>
            {dirty && (
              <footer className="form-footer level">
                <div className="level-left" />
                <div className="level-right">
                  <div className="level-item">
                    <button type="button" onClick={() => form.reset()} className="back button is-outlined is-rounded">
                      Discard
                    </button>
                  </div>
                  <div className="level-item">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="next button is-small is-link"
                      disabled={submitting || hasValidationErrors}
                    >
                      Save
                    </button>
                  </div>
                </div>
              </footer>
            )}
          </>
        );
      }}
    />
  );
};

CallLogForm.defaultProps = {
  conference: undefined,
  callCampaign: undefined,
  callDisposition: undefined,
  campaignAudience: undefined
};

CallLogForm.propTypes = {
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  conference: PropTypes.instanceOf(Object),
  callCampaign: PropTypes.instanceOf(Object),
  updateConference: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  callDisposition: PropTypes.instanceOf(Object),
  campaignAudience: PropTypes.instanceOf(Object),
  callPurposes: PropTypes.instanceOf(Array).isRequired
};

export default connect(null, { updateConference })(CallLogForm);
