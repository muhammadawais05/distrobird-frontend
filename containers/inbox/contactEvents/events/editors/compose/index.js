import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useDispatch } from "react-redux";
import { useState, useRef, useCallback, useMemo } from "react";

import SendButton from "./send";
import SmsFields from "./smsFields";
import EmailFields from "./emailFields";
import TypingEvent from "./typingEvent";
import Editor from "../../../../../../components/editor";
import { getPlainText } from "../../../../../../lib/object";
import createSms from "../../../../../../actions/sms/createSms";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import createEmail from "../../../../../../actions/emails/createEmail";
import { DIMENSIONS } from "../../../../../../lib/resourceUtil/templates";
import Switcher from "../../../../../../components/editor/footer/switcher";
import { INBOX_EDITOR_TYPE } from "../../../../../../components/editor/config";

const Compose = ({
  auth,
  online,
  afterSend,
  editorType,
  onMinimize,
  showSource,
  sourceParams,
  channelParams,
  initialValues, // source, channel, sourceData, channelData, subject?, body?, cc?, bcc?, reply_to?
  contactEventId,
  conversationId,
  fieldsComponent,
  footerComponent
}) => {
  const submit = useRef();
  const additionalParams = useRef({});

  const dispatch = useDispatch();

  const [error, setError] = useState(null); // todo  {error && <p className="error-toast">{error.detail}</p>}
  const [isValid, setIsValid] = useState(true);
  const [editorTypeObject, setEditorTypeObject] = useState(() => INBOX_EDITOR_TYPE[editorType || "email"]);

  const isEmail = useCallback(() => editorTypeObject.value === "email", [editorTypeObject.value]);

  const onSubmit = useCallback((params) => {
    additionalParams.current = params;
    submit.current();
  }, []);

  const afterSwitch = (form) => {
    form.change("cc", undefined);
    form.change("bcc", undefined);
    form.change("source", undefined);
    form.change("channel", undefined);
    form.change("reply_to", undefined);
    form.change("reply_to_message_id", undefined);
  };

  const renderDropup = useCallback(
    (form, disabled) => {
      if (footerComponent) return <div className="level-right">{footerComponent(form, disabled, onSubmit)}</div>;

      // NOTE: Default. Also a switcher isn't needed if an editor type was provided
      return (
        <div className="level-right">
          {!editorType && (
            <Switcher
              form={form}
              editorType={editorTypeObject}
              editorTypes={INBOX_EDITOR_TYPE}
              setEditorType={setEditorTypeObject}
              afterSwitch={() => afterSwitch(form)}
            />
          )}
          <SendButton disabled={disabled} onSubmit={onSubmit} />
        </div>
      );
    },
    [editorType, editorTypeObject, footerComponent, onSubmit]
  );

  const onFormSubmit = ({
    cc,
    bcc,
    body,
    files,
    source,
    subject,
    channel,
    reply_to: replyTo,
    thread_id: threadId,
    reply_to_message_id: replyToMessageId
  }) => {
    const data = {
      ...additionalParams.current,
      channel_ids: channel.map((c) => c.id),
      body: isEmail() ? body : getPlainText(body),
      [isEmail() ? "email_inbox_assignable_id" : "number_id"]: source[0].id
    };

    if (files?.length) {
      data.blob_ids = [];
      files.forEach((f) => {
        if (f.blob_id) data.blob_ids.push(f.blob_id);
      });
    }

    if (isEmail()) {
      data.subject = subject;
      if (threadId) data.thread_id = threadId;
      if (cc?.length) data.cc = cc.map((c) => c.id);
      if (bcc?.length) data.bcc = bcc.map((b) => b.id);
      if (replyTo?.length) data.reply_to = replyTo.map((r) => r.id);
      if (replyToMessageId) data.reply_to_message_id = replyToMessageId;
    }

    return dispatch((isEmail() ? createEmail : createSms)(data))
      .then(() => {
        afterSend?.();
      })
      .catch();
  };

  const validate = useCallback(
    (values) => {
      const errors = {};

      if (!isEmail() && !values.body?.trim().length) errors.body = "Message is required";

      if (!values.source?.length) errors.source = "Sender is required";

      if (!values.channel?.length) errors.channel = "Recipient is required";

      return errors;
    },
    [isEmail]
  );

  const renderFields = (form, values) => {
    if (fieldsComponent) return fieldsComponent(form, values);

    // NOTE: Default
    return isEmail() ? (
      <EmailFields
        auth={auth}
        form={form}
        online={online}
        values={values}
        showSource={showSource}
        sourceParams={sourceParams}
        channelParams={channelParams}
        initialValues={initialValues}
      />
    ) : (
      <SmsFields auth={auth} online={online} form={form} values={values} />
    );
  };

  const initialFormValues = useMemo(() => {
    const obj = {
      source: initialValues.source,
      channel: initialValues.channel
    };
    if (isEmail()) {
      obj.cc = initialValues.cc;
      obj.bcc = initialValues.bcc;
      obj.subject = initialValues.subject;
      obj.body = initialValues.body || "";
      obj.reply_to = initialValues.reply_to;
      obj.reply_to_message_id = initialValues.reply_to_message_id;
    }
    return obj;
  }, [isEmail, initialValues]);

  return (
    <Form
      validate={validate}
      onSubmit={onFormSubmit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialFormValues}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        submit.current = handleSubmit;

        return (
          <form onSubmit={handleSubmit}>
            <Editor
              auth={auth}
              form={form}
              online={online}
              onMinimize={onMinimize}
              dimensions={DIMENSIONS}
              showSubject={isEmail()}
              setIsValid={setIsValid}
              newFiles={values?.files}
              editorType={editorTypeObject.value}
              fieldsComponent={() => renderFields(form, values)}
              footerComponent={() => renderDropup(form, submitting || hasValidationErrors || !isValid)}
            />
            <TypingEvent
              memberId={auth.member.id}
              contactEventId={contactEventId}
              conversationId={conversationId}
              editorType={editorTypeObject.value}
              memberName={auth.member.attributes.name}
            />
          </form>
        );
      }}
    />
  );
};

Compose.defaultProps = {
  showSource: true,
  initialValues: {},
  afterSend: undefined,
  onMinimize: undefined,
  editorType: undefined,
  sourceParams: undefined,
  channelParams: undefined,
  conversationId: undefined,
  contactEventId: undefined,
  footerComponent: undefined,
  fieldsComponent: undefined
};

Compose.propTypes = {
  afterSend: PropTypes.func,
  showSource: PropTypes.bool,
  onMinimize: PropTypes.func,
  editorType: PropTypes.string,
  footerComponent: PropTypes.func,
  fieldsComponent: PropTypes.func,
  contactEventId: PropTypes.string,
  conversationId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  sourceParams: PropTypes.instanceOf(Object),
  channelParams: PropTypes.instanceOf(Object),
  initialValues: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Compose;
