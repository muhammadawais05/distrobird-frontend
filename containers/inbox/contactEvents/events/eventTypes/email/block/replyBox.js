import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";

import Compose from "../../../editors/compose";
import getPath from "../../../../../../../config/url";
import Image from "../../../../../../../components/image";
import { stringifyUrlAndParams } from "../../../../../../../lib/object";
import loadingImage from "../../../../../../../public/images/loading.gif";
import getChannels from "../../../../../../../actions/channels/getChannels";
import { getEmailForTag } from "../../../../../../../lib/resourceUtil/inbox";
import { getNameForTag } from "../../../../../../../lib/resourceUtil/people";
import useEmailBodyThread from "../../../../../../../components/hooks/useEmailBodyThread";
import getEmailInboxAssignables from "../../../../../../../actions/emailInboxAssignables/getEmailInboxAssignables";

const buildEmailToChannelObj = (channels) => {
  return Object.values(channels).reduce((obj, item) => {
    obj[item.attributes.channel] = item;
    return obj;
  }, {});
};

const buildTagNames = (participants, channelAry, emailToChannel, people, emailToSkip = undefined) => {
  participants.forEach((participant) => {
    if (emailToSkip !== participant.attributes.email_address) {
      const tag = getNameForTag(emailToChannel[participant.attributes.email_address], people);
      if (tag) channelAry.push(tag);
    }
  });
};

const getSubject = (subject, messageType) => {
  const str = (subject || "").toLowerCase().replace(/\s+/g, "");
  if (messageType === "reply") return str.startsWith("re:") ? subject : `Re: ${subject || ""}`;

  return str.startsWith("fwd:") ? subject : `Fwd: ${subject || ""}`;
};

// todo: typing in email conversation is tricky.. do I publish for all conversations?? threads only for replies
// ----- others don't work
// todo if a channel is changed for a person, do we find the contact events, change the person on the contact events and then the conversations and reassign to the new person?
// todo: revisit how I handle reply_to ... ask Edwin

// TODO: consider how visibility checks affect these message boxes...??
// todo when you click reply, which email becomes to.. cos in a timeline scenario... email can show up for each person... and when you click reply??

const ReplyBox = ({
  auth,
  email,
  online,
  messageType,
  emailAddress,
  closeReplyBox,
  contactEventId,
  conversationId,
  participantObj
}) => {
  const dispatch = useDispatch();

  const [loadingMessageThread, setLoadingMessageThread] = useState(true);
  const [loadingSource, setLoadingSource] = useState(messageType === "reply");
  const [loadingChannel, setLoadingChannel] = useState(messageType === "reply");

  const { emailThread, loadingEmailThread } = useEmailBodyThread({
    id: email.id,
    type: `for_${messageType === "reply" ? "reply" : "forward"}`
  });

  const [initialValues, setInitialValues] = useState({
    body: "",
    thread_id: email.attributes.thread_id,
    subject: getSubject(email.attributes.subject, messageType),
    reply_to_message_id: messageType === "forward_new_conversation" ? undefined : email.attributes.nylas_id
  });

  useEffect(() => {
    if (loadingChannel && messageType === "reply") {
      const channelAry = Object.entries(participantObj).reduce((ary, [key, participants]) => {
        participants.forEach(({ attributes: { email_address } }) => {
          // NOTE: skip fetching the email address that was used to receive the email
          if (key !== "to" || emailAddress !== email_address) ary.push(email_address);
        });
        return ary;
      }, []);

      const url = stringifyUrlAndParams(getPath("channelsPath", { organization_id: auth.organization.id }).as, {
        channel: channelAry,
        type: "for_channels"
      });

      dispatch(getChannels(url))
        .then((res) => {
          if (res.channel) {
            // NOTE: set the to, cc, bcc, reply_to fields
            const obj = {};
            const channel = [];

            const emailToChannel = buildEmailToChannelObj(res.channel);

            // 1a. sender
            buildTagNames(participantObj.sentFrom, channel, emailToChannel, res.person);

            // 1b. other 'to' channels
            buildTagNames(participantObj.to, channel, emailToChannel, res.person, emailAddress);

            obj.channel = channel;

            // 2. cc
            if (participantObj.cc.length) {
              obj.cc = [];
              buildTagNames(participantObj.cc, obj.cc, emailToChannel, res.person);
            }

            // 3. bcc
            if (participantObj.bcc.length) {
              obj.bcc = [];
              buildTagNames(participantObj.cc, obj.bcc, emailToChannel, res.person);
            }

            setInitialValues((state) => ({ ...state, ...obj, channelData: res }));
          }
        })
        .catch()
        .finally(() => setLoadingChannel(false));
    }
  }, [dispatch, messageType, emailAddress, loadingChannel, participantObj, auth.organization.id]);

  useEffect(() => {
    if (loadingSource && messageType === "reply") {
      const url = stringifyUrlAndParams(
        getPath("emailInboxAssignablesPath", { organization_id: auth.organization.id }).route,
        { email: emailAddress, type: "for_email" }
      );

      dispatch(getEmailInboxAssignables(url))
        .then((res) => {
          if (res.email_inbox_assignable) {
            // 1. from
            setInitialValues((state) => ({
              ...state,
              sourceData: res,
              source: [getEmailForTag(Object.values(res.email_inbox_assignable)[0], res)]
            }));
          } else {
            alert(`Your ${emailAddress} email address is not available`);
            closeReplyBox();
          }
        })
        .catch()
        .finally(() => setLoadingSource(false));
    }
  }, [closeReplyBox, messageType, emailAddress, loadingSource, auth.organization.id, dispatch]);

  useEffect(() => {
    if (loadingEmailThread === false) {
      setInitialValues((state) => ({ ...state, body: emailThread.content }));
      setLoadingMessageThread(false);
    }
  }, [emailThread, loadingEmailThread]);

  if (loadingSource || loadingChannel || loadingMessageThread)
    return (
      <div className="conversation-content-loader">
        <Image src={loadingImage} alt="" width="24px" />
        &nbsp; Please wait...
      </div>
    );

  return (
    <section className="conversation-content conversation-content-input inline-reply">
      <div className="conversation-input-tab is-active">
        <Compose
          auth={auth}
          online={online}
          editorType="email"
          showSource={false}
          afterSend={closeReplyBox}
          initialValues={initialValues}
          contactEventId={contactEventId}
          conversationId={conversationId}
        />
      </div>
    </section>
  );
};

ReplyBox.propTypes = {
  online: PropTypes.bool.isRequired,
  messageType: PropTypes.string.isRequired,
  closeReplyBox: PropTypes.func.isRequired,
  emailAddress: PropTypes.string.isRequired,
  contactEventId: PropTypes.string.isRequired,
  conversationId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  email: PropTypes.instanceOf(Object).isRequired,
  participantObj: PropTypes.instanceOf(Object).isRequired
};

export default ReplyBox;
