import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { Field, Form, FormSpy } from "react-final-form";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Wait from "./wait";
import Editor from "../../editor";
import { WAIT_PERIODS } from "./config";
import { destroyFile } from "../../../actions/rules";
import { FORM_WITH_VALUES } from "../../../config/form";
import CheckboxSlider from "../../inputs/checkboxSlider";
import { getEmailForTag } from "../../../lib/resourceUtil/inbox";
import { DIMENSIONS } from "../../../lib/resourceUtil/templates";
import { getNameForTag } from "../../../lib/resourceUtil/people";
import { doNothing, dispatchOtherReplay } from "../../../lib/object";
import EmailFields from "../../../containers/inbox/contactEvents/events/editors/compose/emailFields";

const SendEmail = ({ auth, blobs, value, online, onChange, ruleData, mutateRule, resourceEvent }) => {
  const dispatch = useDispatch();

  const finalForm = useRef();

  const [isValid, setIsValid] = useState(true);
  const [formValues, setFormValues] = useState();
  const [formValid, setFormValid] = useState(false);

  const mustUseSource = resourceEvent.attributes.group_name !== "Emails";
  const mustUseSubject = mustUseSource;

  const rule = useMemo(() => (ruleData.rule ? Object.values(ruleData.rule)[0] : {}), [ruleData.rule]);
  const isCompleted = !!rule?.attributes?.is_completed;

  const [initialValues] = useState(() => {
    const obj = {
      subject: value?.subject,
      custom_recipient: false,
      use_channel: !!value?.use_channel,
      use_source: mustUseSource || !!value?.use_source,
      use_subject: mustUseSubject || !!value?.use_subject
    };

    if (obj.use_channel || (!mustUseSource && obj.use_source) || (!mustUseSubject && obj.use_subject))
      obj.custom_recipient = true;

    if (value?.wait_time) obj.wait_time = value.wait_time;
    if (value?.wait_period) obj.wait_period = WAIT_PERIODS[value.wait_period];

    obj.source = [];
    obj.channel = [];
    value?.channel_ids?.forEach((channelId) => {
      const data = getNameForTag(ruleData.channel[channelId], ruleData.person);
      if (data) obj.channel.push(data);
    });
    if (value?.email_inbox_assignable_id) {
      const data = getEmailForTag(ruleData.email_inbox_assignable[value.email_inbox_assignable_id], ruleData);
      if (data) obj.source.push(data);
    }
    return obj;
  });

  const [existingBlobIds, setExistingBlobIds] = useState(() => {
    if (!value?.blob_ids?.length) return [];

    return value.blob_ids.reduce((arr, blobId) => {
      // NOTE: this check should be done since it's possible to have an existingBlodId record that doesnt exists.
      if (blobs[blobId]) arr.push(blobId);
      return arr;
    }, []);
  });

  const existingFiles = useMemo(() => {
    return existingBlobIds.reduce((arr, blobId) => {
      arr.push(blobs[blobId]);
      return arr;
    }, []);
  }, [blobs, existingBlobIds]);

  const validate = useCallback((values) => {
    const errors = {};

    if (values.use_channel && !values.channel?.length) errors.channel = "Recipient is required";

    if (values.use_source && !values.source?.length) errors.source = "Sender is required";

    return errors;
  }, []);

  const onFormChange = useCallback(
    ({ values, hasValidationErrors }) => {
      const newValues = {
        body: values.body,
        blob_ids: [...existingBlobIds]
      };
      if (values.files?.length) {
        values.files.forEach((f) => {
          if (f.blob_id) newValues.blob_ids.push(f.blob_id);
        });
      }
      if (values.use_source) {
        newValues.use_source = true;
        newValues.email_inbox_assignable_id = values.source?.[0]?.id;
      }

      if (values.use_subject) {
        newValues.use_subject = true;
        newValues.subject = values.subject;
      }

      if (values.use_channel) {
        newValues.use_channel = true;
        newValues.channel_ids = values.channel?.map((c) => c.id);
        if (values.cc?.length) newValues.cc = values.cc.map((c) => c.id);
        if (values.bcc?.length) newValues.bcc = values.bcc.map((b) => b.id);
        if (values.reply_to?.length) newValues.reply_to = values.reply_to.map((r) => r.id);
      }

      if (values.wait_time && values.wait_period?.value) {
        newValues.wait_time = values.wait_time;
        newValues.wait_period = values.wait_period.value;
      }
      setFormValues(newValues);
      setFormValid(!hasValidationErrors);
    },
    [existingBlobIds]
  );

  const onExistingFileRemove = useCallback(
    (attachmentId, blobId) => {
      if (!online) return undefined;

      dispatchOtherReplay(onExistingFileRemove, attachmentId);
      return dispatch(destroyFile(attachmentId))
        .then(() => {
          setExistingBlobIds((blobIds) => blobIds.filter((bid) => bid !== blobId));
          const newRule = {
            ...rule,
            attributes: { ...rule.attributes }
          };
          newRule.attributes.files_data = rule.attributes.files_data.filter((item) => item.id !== attachmentId);
          mutateRule({ rule: { [rule.id]: newRule } });
        })
        .catch();
    },
    [online, dispatch, rule, mutateRule]
  );

  useEffect(() => {
    onChange(formValues, formValid && isValid);
  }, [formValues, formValid, isValid]);

  // NOTE: Deps not needed here. This needs to run once on mount.
  // NOTE: Wait for the field to mount fully before setting the value so char counter can pick up change
  useEffect(() => {
    if (value?.body) finalForm.current.change(`body`, value?.body);
  }, []);

  const onCustomRecipientChange = useCallback(
    (e) => {
      const { checked } = e.target;
      finalForm.current.change(`use_channel`, checked);
      finalForm.current.change(`custom_recipient`, checked);
      finalForm.current.change(`use_source`, mustUseSource || checked);
      finalForm.current.change(`use_subject`, mustUseSubject || checked);
    },
    [mustUseSource, mustUseSubject]
  );

  const fieldsComponent = useCallback(
    (form, values) => (
      <EmailFields
        auth={auth}
        form={form}
        online={online}
        values={values}
        disabled={isCompleted}
        showSource={values.use_source}
        showChannel={values.use_channel}
      />
    ),
    [auth, isCompleted, online]
  );

  return (
    <Form
      validate={validate}
      onSubmit={doNothing}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, handleSubmit }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <Wait disabled={isCompleted} />
            <div className="input-group">
              <div className="toggle-block">
                <Field
                  className="check"
                  disabled={isCompleted}
                  name="custom_recipient"
                  label="Custom Recipient"
                  component={CheckboxSlider}
                  labelClassName="toggle-text"
                  onChange={onCustomRecipientChange}
                />
              </div>
            </div>
            <Editor
              auth={auth}
              form={form}
              online={online}
              editorType="email"
              disabled={isCompleted}
              dimensions={DIMENSIONS}
              setIsValid={setIsValid}
              newFiles={values?.files}
              existingFiles={existingFiles}
              showSubject={values.use_subject}
              onExistingFileRemove={onExistingFileRemove}
              fieldsComponent={() => fieldsComponent(form, values)}
            />
            <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />
          </form>
        );
      }}
    />
  );
};

SendEmail.defaultProps = {
  value: undefined
};

SendEmail.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Object),
  mutateRule: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  blobs: PropTypes.instanceOf(Object).isRequired,
  ruleData: PropTypes.instanceOf(Object).isRequired,
  resourceEvent: PropTypes.instanceOf(Object).isRequired
};

export default SendEmail;
