import PropTypes from "prop-types";

import ThreadMessage from "./message";

const Replies = ({ emails, emailParticipant }) =>
  emails.map((email) => <ThreadMessage email={email} key={email.id} emailParticipant={emailParticipant} />);

Replies.propTypes = {
  emails: PropTypes.instanceOf(Array).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default Replies;
