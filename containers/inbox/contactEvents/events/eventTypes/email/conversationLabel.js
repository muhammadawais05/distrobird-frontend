import pluralize from "pluralize";
import PropTypes from "prop-types";

import EventTime from "../sections/eventTime";

const DISPLAYED_PARTICIPANTS = 3;

const ConversationLabel = ({ contactEvent, email, emailParticipant, auth, shouldDisplayTime }) => {
  const getParticipants = () => {
    const participants = [];
    let len = email.attributes.email_participant_ids.length;
    for (let i = 0; i < len; i += 1) {
      const participant = emailParticipant[email.attributes.email_participant_ids[i]];
      if (participant.attributes.email_address === auth.member.attributes.email) {
        participants.unshift("You");
        if (participants.length > DISPLAYED_PARTICIPANTS - 1) break;
      } else {
        participants.push(participant.attributes.name || participant.attributes.email_address);
      }
    }

    let str = participants[0];
    len = participants.length > DISPLAYED_PARTICIPANTS ? DISPLAYED_PARTICIPANTS : participants.length;

    for (let i = 1; i < len; i += 1) str += `, ${participants[i]}`;

    if (participants.length > DISPLAYED_PARTICIPANTS) {
      return `${str} and ${pluralize("other", participants.length - DISPLAYED_PARTICIPANTS, true)}`;
    }

    return str;
  };

  return (
    <h5 className="conversation-label">
      {shouldDisplayTime && (
        <EventTime
          contactEvent={contactEvent}
          render={(formattedTime) => <span className="conversation-timestamp">{formattedTime}</span>}
        />
      )}
      {getParticipants()}
    </h5>
  );
};

ConversationLabel.propTypes = {
  shouldDisplayTime: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  email: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default ConversationLabel;
