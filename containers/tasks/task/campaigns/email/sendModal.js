import pluralize from "pluralize";
import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useDispatch } from "react-redux";
import { useCallback, useEffect, useRef, useState, useMemo } from "react";

import Header from "../header";
import Attachments from "../attachments";
import EditCampaign from "../editCampaign";
import Editor from "../../../../../components/editor";
import { FORM_WITH_VALUES } from "../../../../../config/form";
import useMouseTrap from "../../../../../components/hooks/useMouseTrap";
import { orgVocab } from "../../../../../lib/resourceUtil/organization";
import { getPersonDefaultInfo } from "../../../../../lib/resourceUtil/people";
import sendEmailCampaign from "../../../../../actions/emailCampaigns/sendEmailCampaign";
import { CAMPAIGN_TEMPLATE_DIMENSIONS } from "../../../../../lib/resourceUtil/templates";
import { getPlainText, normalizeData, dispatchOtherReplay } from "../../../../../lib/object";

const mouseTrapKeys = ["ctrl+enter"];

const SendModal = ({ auth, online, onClose, setAllDone, initialData }) => {
  const finalForm = useRef();

  const dispatch = useDispatch();

  const [isValid, setIsValid] = useState(true);

  const [canEdit, setCanEdit] = useState(false);
  const [data, setData] = useState(initialData);
  const [initialValues, setInitialValues] = useState(() => ({
    subject: data.campaignAudience.attributes.subject
  }));
  const [files, setFiles] = useState(initialData.campaignTemplate.attributes.final_files_data);

  const isEditable = !data.campaignTemplate.attributes.template_id;

  const callback = useCallback(() => finalForm.current?.submit(), []);

  useMouseTrap({ trigger: mouseTrapKeys, callback });

  // NOTE: Wait for the field to mount fully before setting the value so char counter can pick up change
  useEffect(() => {
    if (canEdit) finalForm.current.change(`body`, data.campaignAudience.attributes.body);
  }, [canEdit, data.campaignAudience.attributes.body]);

  const getName = () => {
    const channelInfo = getPersonDefaultInfo(data.person, [data.channel]);
    return channelInfo.name || channelInfo.email;
  };

  const onEdit = () => setCanEdit(true);

  const getBlobIds = (values) => {
    const blobIds = files.map((file) => file.blob_id);
    if (canEdit)
      values?.files?.forEach((newFile) => {
        if (newFile.blob_id) blobIds.push(newFile.blob_id);
      });
    return blobIds;
  };

  const submit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(submit, values);

    const payload = {
      id: data.emailCampaign.id,
      blob_ids: getBlobIds(values),
      channel_ids: [data.channel.id],
      email_inbox_id: data.emailInbox.id,
      sequence_item_id: data.sequenceItem.id,
      campaign_audience_id: data.campaignAudience.id,
      body: canEdit ? values.body : data.campaignAudience.attributes.body,
      subject: getPlainText(canEdit ? values.subject : data.campaignAudience.attributes.subject)
    };

    return dispatch(sendEmailCampaign(payload))
      .then((res) => {
        if (res.data) {
          const obj = normalizeData(res);
          const emailInbox = Object.values(obj.email_inbox || {})[0];
          if (obj.campaign_audience) {
            setIsValid(true);
            setCanEdit(false);
            const campaignAudience = Object.values(obj.campaign_audience)[0];
            const campaignTemplate = Object.values(obj.campaign_template)[0];
            setData({
              emailInbox,
              campaignTemplate,
              campaignAudience,
              person: Object.values(obj.person)[0],
              channel: Object.values(obj.channel)[0],
              sequence: Object.values(obj.sequence)[0],
              sequenceItem: Object.values(obj.sequence_item)[0],
              emailCampaign: Object.values(obj.email_campaign)[0]
            });
            setInitialValues({ subject: campaignAudience.attributes.subject });
            setFiles(campaignTemplate.attributes.final_files_data);
            finalForm.current.reset();
          } else {
            setAllDone(true);
          }
        } else {
          setAllDone(true);
        }
      })
      .catch();
  };

  const validate = useCallback((val, fieldName) => (val?.trim()?.length ? undefined : `${fieldName} is required`), []);

  const onFileRemove = useCallback((id) => setFiles((state) => state.filter((file) => file.id !== id)), []);

  const vocabulary = useMemo(() => orgVocab(auth).contacts || "person", [auth]);

  return (
    <>
      <Header data={data} onClose={onClose} />
      <Form
        onSubmit={submit}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <form noValidate="" onSubmit={handleSubmit}>
              <div className="relay-modal-body conversation-content-wrapper">
                <h6 className="relay-modal-head">
                  <span className="manual-send-control">
                    <i className="fas fa-angle-left" />
                  </span>{" "}
                  {`${pluralize(vocabulary.toLowerCase(), data.emailCampaign.attributes.entered_count, true)} to go`}{" "}
                  <span className="manual-send-control">
                    <i className="fas fa-angle-right" />
                  </span>
                </h6>
                <p className="relay-modal-info">
                  Now sending to: <span className="recipient-name">{getName()}</span>
                </p>
                {isEditable && !canEdit && <EditCampaign onEdit={onEdit} />}
                <div className="template-body-wrapper conversation-content-input has-attachment">
                  {canEdit ? (
                    <Editor
                      auth={auth}
                      form={form}
                      showSubject
                      online={online}
                      editorType="email"
                      validate={validate}
                      existingFiles={files}
                      setIsValid={setIsValid}
                      newFiles={values?.files}
                      onExistingFileRemove={onFileRemove}
                      dimensions={CAMPAIGN_TEMPLATE_DIMENSIONS}
                    />
                  ) : (
                    <div className="template-body inline">
                      <div className="template-subject">
                        Subject: <b dangerouslySetInnerHTML={{ __html: initialValues.subject }} />
                      </div>
                      <div
                        className="template-body-msg"
                        dangerouslySetInnerHTML={{ __html: data.campaignAudience.attributes.body }}
                      />
                    </div>
                  )}
                  {!canEdit && files.length > 0 && (
                    <Attachments files={files} canDelete={isEditable} onFileRemove={onFileRemove} />
                  )}
                </div>
              </div>
              <footer className="relay-modal-footer">
                <div className="send-shortcut">CTRL + Enter to Send</div>
                <button
                  type="submit"
                  disabled={hasValidationErrors || submitting || !isValid}
                  className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                >
                  Send
                </button>
              </footer>
            </form>
          );
        }}
      />
    </>
  );
};

SendModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  setAllDone: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  initialData: PropTypes.instanceOf(Object).isRequired
};

export default SendModal;
