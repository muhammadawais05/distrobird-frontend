import PropTypes from "prop-types";
import { useMemo } from "react";

import ParticipantList from "../participantList";
import { buildParticipantObj } from "../../../../../../../lib/resourceUtil/inbox";

const Participants = ({ email, emailParticipant }) => {
  const participantObj = useMemo(() => {
    return buildParticipantObj(email.attributes.email_participant_ids, emailParticipant);
  }, [email.attributes.email_participant_ids, emailParticipant]);

  return <ParticipantList participantObj={participantObj} subject={email.attributes.subject} />;
};

Participants.propTypes = {
  email: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default Participants;
