import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useCallback } from "react";

import { TYPERS } from "../../../../../../constants/inbox";
import { getPlainText, stringToNames } from "../../../../../../lib/object";
import OnFormFieldChange from "../../../../../../components/onFormFieldChange";

const TypingEvent = ({ pubNub, memberId, editorType, memberName, contactEventId, conversationId }) => {
  // NOTE: There might be considerations for tracking an onBlur event, publishing typing off on submit or cancel or when app goes to background
  // NOTE: But not needed since typing indicators can time out
  // NOTE: Normally, we would throttle the typing event publish but froala already throttles the typing event

  const isEmail = editorType === "email";
  const { firstName } = stringToNames(memberName);

  const publish = useCallback(
    (action) => {
      const payload = { memberId, firstName };
      if (contactEventId) payload.contactEventId = contactEventId;
      pubNub.publish({
        storeInHistory: false,
        channel: `conversation-${conversationId}`,
        message: { payload, type: TYPERS, action }
      });
    },
    [conversationId, contactEventId, firstName, memberId, pubNub]
  );

  const onPublishTypingOn = useCallback(() => publish("on"), [publish]);

  const onTextChange = useCallback(
    (val) => {
      if (isEmail ? val : getPlainText(val)) {
        publish("on");
      } else {
        publish("off");
      }
    },
    [isEmail, publish]
  );

  // NOTE: debouncing this as client side uploads triggers several form changes
  const debouncedFilesChange = debounce(onPublishTypingOn, 800);

  return conversationId ? (
    <>
      <OnFormFieldChange field="body" onChange={onTextChange} />
      <OnFormFieldChange field="files" onChange={debouncedFilesChange} />
      {isEmail && (
        <>
          <OnFormFieldChange field="subject" onChange={onTextChange} />
          {["source", "channel", "cc", "bcc", "reply_to"].map((recipient) => (
            <OnFormFieldChange key={recipient} field={recipient} onChange={onPublishTypingOn} />
          ))}
        </>
      )}
    </>
  ) : null;
};

TypingEvent.defaultProps = {
  conversationId: undefined,
  contactEventId: undefined
};

TypingEvent.propTypes = {
  conversationId: PropTypes.string,
  contactEventId: PropTypes.string,
  memberId: PropTypes.string.isRequired,
  memberName: PropTypes.string.isRequired,
  editorType: PropTypes.string.isRequired,
  pubNub: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ pubNub: { pubNub } }) => ({ pubNub });

export default connect(mapStateToProps)(TypingEvent);
