import PropTypes from "prop-types";

import ThreadMessage from "./message";

const PreviousEmails = ({ emails, emailParticipant }) =>
  emails.map((email) => <ThreadMessage email={email} key={email.id} emailParticipant={emailParticipant} />);

PreviousEmails.propTypes = {
  emails: PropTypes.instanceOf(Array).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default PreviousEmails;
