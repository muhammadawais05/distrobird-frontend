import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useCallback, useState, useEffect } from "react";

import FromTo from "./fromTo";
import Compose from "../editors/compose";
import getPath from "../../../../../config/url";
import SendButton from "../editors/compose/send";
import getNoNumberNotification from "../../notifications/noNumber";
import getNumbers from "../../../../../actions/numbers/getNumbers";
import getNoChannelNotification from "../../notifications/noChannel";
import getChannels from "../../../../../actions/channels/getChannels";
import generalNotification from "../../../../../lib/notifications/general";
import { doNothing, stringifyUrlAndParams } from "../../../../../lib/object";
import { openToastr } from "../../../../../reducers/toastrBox/toastrBoxReducer";

const SmsBox = ({
  auth,
  online,
  lastSource,
  lastChannel,
  setOpenSmsBox,
  setOpenActions,
  toggleBuyModal,
  setLoadingSmsBox,
  selectedConversation
}) => {
  const dispatch = useDispatch();

  const [sources, setSources] = useState(); // Numbers
  const [channels, setChannels] = useState();

  const [initialValues, setInitialValues] = useState({});
  const [loadingSource, setLoadingSource] = useState(true);
  const [loadingChannel, setLoadingChannel] = useState(true);

  const closeSmsBox = useCallback(() => {
    setLoadingSmsBox(false);
    setOpenSmsBox(false);
    setOpenActions(true);
  }, [setOpenSmsBox, setOpenActions, setLoadingSmsBox]);

  useEffect(() => {
    if (loadingChannel) {
      const url = stringifyUrlAndParams(getPath("channelsPath", { organization_id: auth.organization.id }).as, {
        per_page: "all",
        type: "for_person_channels",
        channel_type: "phone_number",
        person_id: selectedConversation.attributes.contactable_id
      });

      dispatch(getChannels(url))
        .then((res) => {
          if (res.channel) {
            const channel = lastChannel && Object.values(res.channel).find((c) => c.attributes.channel === lastChannel);

            if (channel)
              setInitialValues((state) => ({
                ...state,
                channel: [{ id: channel.id }]
              }));

            setChannels(res.channel);
            setLoadingChannel(false);
          } else {
            const resource = "channels";
            dispatch(
              openToastr(
                generalNotification({
                  resource,
                  autoDismiss: false,
                  component: ({ componentId }) => getNoChannelNotification(resource, componentId, "a phone number")
                })
              )
            );
            closeSmsBox();
          }
        })
        .catch(closeSmsBox);
    }
  }, [
    dispatch,
    lastChannel,
    closeSmsBox,
    loadingChannel,
    auth.organization.id,
    selectedConversation.attributes.contactable_id
  ]);

  useEffect(() => {
    if (loadingSource) {
      const url = stringifyUrlAndParams(
        getPath("numbersPath", {
          organization_id: auth.organization.id
        }).as,
        {
          per_page: "all",
          type: "for_assignable_numbers",
          assignable_id: selectedConversation.attributes.assignable_id,
          assignable_type: selectedConversation.attributes.assignable_type
        }
      );

      dispatch(getNumbers(url))
        .then((res) => {
          if (res.number) {
            const source = lastSource && Object.values(res.number).find((n) => n.attributes.source === lastSource);

            if (source)
              setInitialValues((state) => ({
                ...state,
                source: [{ id: source.id }]
              }));

            setSources(res.number);
            setLoadingSource(false);
          } else {
            const resource = "numbers";
            dispatch(
              openToastr(
                generalNotification({
                  resource,
                  autoDismiss: false,
                  component: ({ componentId }) => getNoNumberNotification(resource, toggleBuyModal, componentId)
                })
              )
            );
            closeSmsBox();
          }
        })
        .catch(closeSmsBox);
    }
  }, [
    dispatch,
    lastSource,
    closeSmsBox,
    loadingSource,
    toggleBuyModal,
    auth.organization.id,
    selectedConversation.attributes.assignable_id,
    selectedConversation.attributes.assignable_type
  ]);

  const footerComponent = useCallback(
    (form, disabled, onSubmit) => (
      <>
        <SendButton disabled={disabled} onSubmit={onSubmit} />
        <FromTo form={form} sources={sources} channels={channels} />
      </>
    ),
    [channels, sources]
  );

  useEffect(() => {
    setOpenActions(loadingSource || loadingChannel);
    setLoadingSmsBox(loadingSource || loadingChannel);
  }, [loadingChannel, loadingSource, setLoadingSmsBox, setOpenActions]);

  if (loadingSource || loadingChannel) return null;

  return (
    <div className="timeline-block no-stem is-new is-sticky">
      <div className="timeline-branch">
        <div className="timeline-time" />
        <div className="timeline-stem" />
      </div>
      <div className="chat-block-wrapper">
        <section className="conversation-content-input sms-min sms-flow">
          <div className="conversation-input-tab is-active">
            <Compose
              auth={auth}
              online={online}
              editorType="sms"
              onMinimize={closeSmsBox}
              fieldsComponent={doNothing}
              initialValues={initialValues}
              footerComponent={footerComponent}
              conversationId={selectedConversation.id}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

SmsBox.defaultProps = {
  lastSource: undefined,
  lastChannel: undefined
};

SmsBox.propTypes = {
  lastSource: PropTypes.string,
  lastChannel: PropTypes.string,
  online: PropTypes.bool.isRequired,
  setOpenSmsBox: PropTypes.func.isRequired,
  toggleBuyModal: PropTypes.func.isRequired,
  setOpenActions: PropTypes.func.isRequired,
  setLoadingSmsBox: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object).isRequired
};

export default SmsBox;
