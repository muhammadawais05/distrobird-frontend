import root from "react-shadow";
import PropTypes from "prop-types";
import Parser from "html-react-parser";
import { useState } from "react";

import Attachments from "../attachments";
import Participants from "./participants";
import { formatEmailBlockDate } from "../../../../../../../lib/resourceUtil/inbox";

const ThreadMessage = ({ email, emailParticipant }) => {
  const [open, setOpen] = useState(false);

  const onClick = () => setOpen((state) => !state);

  return (
    <div onClick={onClick} className={`conversation-message-wrapper${open ? "" : " collapsed"}`}>
      <div className="conversation-message-head">
        {open && <Participants email={email} emailParticipant={emailParticipant} />}
        {!open && <p className="conversation-message-snippet">{email.attributes.snippet}</p>}
        <div className="conversation-message-date">{formatEmailBlockDate(email.attributes.date)}</div>
      </div>
      <div className="conversation-message-body">
        {open && (
          <>
            <root.div>
              <div>{Parser(email.attributes.body)}</div>
            </root.div>
            <Attachments loading={false} files={email.attributes.attached_files_data} />
          </>
        )}
      </div>
    </div>
  );
};

ThreadMessage.propTypes = {
  email: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default ThreadMessage;
