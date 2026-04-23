import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useEffect, useCallback } from "react";

import Compose from "../editors/compose";
import getPath from "../../../../../config/url";
import DistroModal from "../../../../../components/modal";
import getNoEmailNotification from "../../notifications/NoEmail";
import { stringifyUrlAndParams } from "../../../../../lib/object";
import getNoChannelNotification from "../../notifications/noChannel";
import getChannels from "../../../../../actions/channels/getChannels";
import { getEmailForTag } from "../../../../../lib/resourceUtil/inbox";
import { getNameForTag } from "../../../../../lib/resourceUtil/people";
import generalNotification from "../../../../../lib/notifications/general";
import { openToastr } from "../../../../../reducers/toastrBox/toastrBoxReducer";
import getEmailInboxAssignables from "../../../../../actions/emailInboxAssignables/getEmailInboxAssignables";

const EmailBox = ({
  auth,
  online,
  lastSource,
  lastChannel,
  selectedConversation,
  setOpenEmailBox,
  setLoadingEmailBox
}) => {
  console.log("selectedConversation", selectedConversation);

  const dispatch = useDispatch();

  const closeEmailBox = useCallback(() => {
    setLoadingEmailBox(false);
    setOpenEmailBox(false);
  }, [setOpenEmailBox, setLoadingEmailBox]);

  const [initialValues, setInitialValues] = useState({});
  const [loadingSource, setLoadingSource] = useState(true);
  const [loadingChannel, setLoadingChannel] = useState(true);

  const [channelParams] = useState(() => ({
    per_page: "all",
    channel_type: "email",
    type: "for_person_channels",
    person_id: selectedConversation.attributes.contactable_id
  }));

  const [sourceParams] = useState(() => ({
    per_page: "all",
    type: "for_assignable_email_inboxes",
    assignable_id: selectedConversation.attributes.assignable_id,
    assignable_type: selectedConversation.attributes.assignable_type
  }));

  useEffect(() => {
    if (loadingChannel) {
      const url = stringifyUrlAndParams(
        getPath("channelsPath", { organization_id: auth.organization.id }).as,
        channelParams
      );

      dispatch(getChannels(url))
        .then((res) => {
          if (res.channel) {
            const channel = lastChannel && Object.values(res.channel).find((c) => c.attributes.channel === lastChannel);

            setInitialValues((state) => ({
              ...state,
              channelData: res,
              channel: channel ? [getNameForTag(channel, res.person)] : undefined
            }));
            setLoadingChannel(false);
          } else {
            const resource = "channels";
            openToastr(
              generalNotification({
                resource,
                autoDismiss: false,
                component: ({ componentId }) => getNoChannelNotification(resource, componentId, "an email")
              })
            );
            closeEmailBox();
          }
        })
        .catch(closeEmailBox);
    }
  }, [lastChannel, dispatch, channelParams, closeEmailBox, loadingChannel, auth.organization.id]);

  useEffect(() => {
    if (loadingSource) {
      const url = stringifyUrlAndParams(
        getPath("emailInboxAssignablesPath", {
          organization_id: auth.organization.id
        }).route,
        sourceParams
      );

      dispatch(getEmailInboxAssignables(url))
        .then((res) => {
          if (res.email_inbox_assignable) {
            const source =
              lastSource &&
              Object.values(res.email_inbox_assignable).find((eia) => eia.attributes.source === lastSource);

            setInitialValues((state) => ({
              ...state,
              sourceData: res,
              source: source ? [getEmailForTag(source, res)] : undefined
            }));
            setLoadingSource(false);
          } else {
            const resource = "email_inbox_assignables";
            dispatch(
              openToastr(
                generalNotification({
                  resource,
                  autoDismiss: false,
                  component: ({ componentId }) =>
                    getNoEmailNotification(
                      resource,
                      componentId,
                      auth.organization.attributes.slug,
                      sourceParams.assignable_type,
                      sourceParams.assignable_id
                    )
                })
              )
            );
            closeEmailBox();
          }
        })
        .catch(closeEmailBox);
    }
  }, [
    dispatch,
    lastSource,
    sourceParams,
    loadingSource,
    closeEmailBox,
    auth.organization.id,
    auth.organization.attributes.slug
  ]);

  useEffect(() => {
    setLoadingEmailBox(loadingSource || loadingChannel);
  }, [loadingChannel, loadingSource, setLoadingEmailBox]);

  if (loadingSource || loadingChannel) return null;

  return (
    <DistroModal open closeModal={closeEmailBox} modalClass="create-macro-modal relay-modal">
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Compose Message</div>
        <div className="close-button" onClick={closeEmailBox} />
      </header>
      <div className="relay-modal-body conversation-content-wrapper input-group">
        <section className="conversation-content-input">
          <Compose
            auth={auth}
            online={online}
            editorType="email"
            afterSend={closeEmailBox}
            sourceParams={sourceParams}
            initialValues={initialValues}
            conversationId={selectedConversation.id}
          />
        </section>
      </div>
    </DistroModal>
  );
};

EmailBox.defaultProps = {
  lastSource: undefined,
  lastChannel: undefined
};

EmailBox.propTypes = {
  lastSource: PropTypes.string,
  lastChannel: PropTypes.string,
  online: PropTypes.bool.isRequired,
  setOpenEmailBox: PropTypes.func.isRequired,
  setLoadingEmailBox: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object).isRequired
};

export default EmailBox;
