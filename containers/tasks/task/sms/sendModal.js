import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import Editor from "../../../../components/editor";
import { FORM_WITH_VALUES } from "../../../../config/form";
import { DIMENSIONS } from "../../../../lib/resourceUtil/templates";
import useMouseTrap from "../../../../components/hooks/useMouseTrap";
import useOrgBalance from "../../../../components/hooks/useOrgBalance";
import sendTaskMessage from "../../../../actions/tasks/sendTaskMessage";
import { getPlainText, dispatchOtherReplay } from "../../../../lib/object";
import SmsFields from "../../../inbox/contactEvents/events/editors/compose/smsFields";

const mouseTrapKeys = ["ctrl+enter"];

const SendModal = ({ task, auth, online, afterSend, initialValues }) => {
  const dispatch = useDispatch();

  const finalForm = useRef();

  const channelParams = useMemo(
    () => ({
      per_page: 10,
      type: "for_person_channels",
      channel_type: "phone_number",
      person_id: task.attributes.person_id
    }),
    [task.attributes.person_id]
  );

  const [isValid, setIsValid] = useState(true);

  const callback = useCallback(() => finalForm.current?.submit(), []);

  useMouseTrap({ trigger: mouseTrapKeys, callback });

  const { hasCredit, toggleAddCredit } = useOrgBalance();

  const submit = useCallback(
    (values) => {
      if (!online) return undefined;

      toggleAddCredit();
      if (!hasCredit) return undefined;

      dispatchOtherReplay(submit, values);

      const payload = {
        id: task.id,
        number_id: values.source[0].id,
        body: getPlainText(values.body),
        channel_ids: values.channel.map((c) => c.id)
      };

      if (values.files?.length) {
        payload.blob_ids = [];
        values.files.forEach((f) => {
          if (f.blob_id) payload.blob_ids.push(f.blob_id);
        });
      }

      return dispatch(sendTaskMessage(payload)).then(afterSend).catch();
    },
    [hasCredit, toggleAddCredit, afterSend, dispatch, online, task.id]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.source?.length) errors.source = "Sender is required";
    if (!values.body?.trim().length) errors.body = "Message is required";
    if (!values.channel?.length) errors.channel = "Recipient is required";

    return errors;
  }, []);

  const renderFields = useCallback(
    (form, values) => {
      return <SmsFields auth={auth} form={form} online={online} values={values} channelParams={channelParams} />;
    },
    [auth, online, channelParams]
  );

  return (
    <Form
      onSubmit={submit}
      validate={validate}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;

        return (
          <form onSubmit={handleSubmit}>
            <Editor
              auth={auth}
              form={form}
              showSubject
              online={online}
              editorType="sms"
              setIsValid={setIsValid}
              dimensions={DIMENSIONS}
              newFiles={values?.files}
              fieldsComponent={() => renderFields(form, values)}
              footerComponent={() => (
                <div className="level-right">
                  <div className="level-item send-btn-group">
                    <div className="dropdown is-up">
                      <button
                        type="submit"
                        disabled={submitting || hasValidationErrors || !isValid}
                        className={`button is-link dropdown-trigger  send-trigger${
                          submitting ? " is-loading-custom" : ""
                        }`}
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              )}
            />
          </form>
        );
      }}
    />
  );
};

SendModal.propTypes = {
  online: PropTypes.bool.isRequired,
  afterSend: PropTypes.func.isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired
};

export default SendModal;
