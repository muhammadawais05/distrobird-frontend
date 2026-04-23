import PropTypes from "prop-types";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useRef, useMemo, useState, useCallback } from "react";
import { serialize as objectToFormData } from "object-to-formdata";

import Nav from "../nav";
import Body from "../body";
import Header from "../header";
import Footer from "../footer";
import FormListeners from "../formListeners";
import {
  isSendToApp,
  parseCallSettings,
  isSendToVoicemail,
  isSendToExternalNumber,
  callSettingsFinalValues,
  speechFieldDescriptions,
  callSettingsInitialValues
} from "../../../../lib/resourceUtil/callSettings";
import { FORM_WITH_VALUES } from "../../../../config/form";
import generalNotification from "../../../../lib/notifications/general";
import { getPolymorphicType, dispatchOtherReplay } from "../../../../lib/object";

const SlideoutBody = ({
  auth,
  data,
  online,
  openToastr,
  updatePrompt,
  callSettingId,
  openOrderingModal,
  updateCallSetting,
  afterSaveCallSettings,
  destroyMediaAttachment,
  closeCallSettingsSlideOut
}) => {
  parseCallSettings(data);
  const callSetting = Object.values(data.call_setting)[0];

  const finalForm = useRef();

  const [currentTabIndex, setCurrentTabIndex] = useState(0);
  const [deletingMediaAttachment, setDeletingMediaAttachment] = useState(false);

  const initialValues = useRef(callSettingsInitialValues(callSetting));

  const callableType = getPolymorphicType(callSetting.attributes.callable_type, false);

  const callableId = callSetting.attributes.callable_id;

  const nextTab = useCallback(() => {
    setCurrentTabIndex(currentTabIndex + 1);
  }, [currentTabIndex]);

  const prevTab = useCallback(() => {
    setCurrentTabIndex(currentTabIndex - 1);
  }, [currentTabIndex]);

  const stages = useCallback(
    (values) => {
      const arr = ["Call Handling & Routing"];
      const toApp = isSendToApp(values);
      const toVoicemail = isSendToVoicemail(values);
      const toExternalNumber = isSendToExternalNumber(values);
      if (toApp) arr.push("Waiting & Queue");
      if (toApp || toVoicemail || toExternalNumber) arr.push("Advanced Settings");
      if (callableType === "team" && toApp) arr.push("Alerts & SLA");
      return arr;
    },
    [callableType]
  );

  const submit = useCallback(
    (values) => {
      if (!online) return undefined;

      const finalValues = callSettingsFinalValues(values);
      const formData = objectToFormData(finalValues);
      dispatchOtherReplay(submit, values);

      return updateCallSetting(callSettingId, formData)
        .then((response) => {
          afterSaveCallSettings(response);
          openToastr(
            generalNotification({
              resource: "call-settings",
              notificationText: "Call settings updated successfully"
            })
          );
          closeCallSettingsSlideOut();
        })
        .catch();
    },
    [online, openToastr, callSettingId, updateCallSetting, afterSaveCallSettings, closeCallSettingsSlideOut]
  );

  const destroyAttachment = useCallback(
    async ({ speechFieldName, speechUrlFieldName }) => {
      if (!online) return undefined;

      setDeletingMediaAttachment(true);
      const params = { field: speechFieldName };
      dispatchOtherReplay(destroyAttachment, {
        speechFieldName,
        speechUrlFieldName
      });

      return destroyMediaAttachment(callSettingId, params)
        .then(() => {
          finalForm.current.change(speechUrlFieldName, undefined);
          openToastr(
            generalNotification({
              resource: "call-settings",
              notificationText: `${speechFieldDescriptions[speechFieldName]} removed sucessfully`
            })
          );
          setDeletingMediaAttachment(false);
          updatePrompt({ open: false });
        })
        .catch(() => {
          setDeletingMediaAttachment(false);
        });
    },
    [callSettingId, destroyMediaAttachment, online, openToastr, updatePrompt]
  );

  const triggerDestroyAttachment = useCallback(
    ({ speechFieldName, speechUrlFieldName }) => {
      updatePrompt({
        open: true,
        confirmText: "Remove",
        disableWith: online ? undefined : "Remove",
        message: `${speechFieldDescriptions[speechFieldName]} will be removed`,
        callback: () => destroyAttachment({ speechFieldName, speechUrlFieldName }),
        headerText: `Remove ${speechFieldDescriptions[speechFieldName].toLowerCase()}`
      });
    },
    [destroyAttachment, online, updatePrompt]
  );

  const tabClassName = useMemo(() => {
    if (currentTabIndex === 0) return "call-handling-routing form-section is-active";
    if (currentTabIndex === 1) return "call-waiting-queue form-section is-active";
    if (currentTabIndex === 2) return "advanced-settings form-section is-active";
    if (currentTabIndex === 3) return "alerts-sla form-section is-active";
    return "";
  }, [currentTabIndex]);

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_VALUES}
      mutators={{ ...arrayMutators }}
      initialValues={initialValues.current}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        const tabs = stages(values);
        finalForm.current = form;
        return (
          <>
            <Header callSetting={callSetting} closeCallSettingsSlideOut={closeCallSettingsSlideOut} />
            <FormListeners form={form} />
            <article className={tabClassName}>
              {callSetting ? (
                <>
                  <Nav tabs={tabs} currentTabIndex={currentTabIndex} />
                  <Body
                    form={form}
                    auth={auth}
                    online={online}
                    values={values}
                    callableId={callableId}
                    callSetting={callSetting}
                    callableType={callableType}
                    currentTab={tabs[currentTabIndex]}
                    openOrderingModal={openOrderingModal}
                    destroyMediaAttachment={triggerDestroyAttachment}
                  />
                </>
              ) : (
                <section className="form-body" />
              )}
              <Footer
                tabs={tabs}
                nextTab={nextTab}
                prevTab={prevTab}
                submit={handleSubmit}
                tabLength={tabs.length}
                submitting={submitting}
                currentTabIndex={currentTabIndex}
                disabled={!online || submitting || hasValidationErrors || deletingMediaAttachment}
              />
            </article>
          </>
        );
      }}
    />
  );
};

SlideoutBody.defaultProps = {
  openOrderingModal: null
};

SlideoutBody.propTypes = {
  openOrderingModal: PropTypes.func,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  callSettingId: PropTypes.string.isRequired,
  updateCallSetting: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  afterSaveCallSettings: PropTypes.func.isRequired,
  destroyMediaAttachment: PropTypes.func.isRequired,
  closeCallSettingsSlideOut: PropTypes.func.isRequired
};

export default SlideoutBody;
