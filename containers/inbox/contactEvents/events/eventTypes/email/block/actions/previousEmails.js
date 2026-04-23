import PropTypes from "prop-types";
import { useState } from "react";
import { useDispatch } from "react-redux";

import getEmails from "../../../../../../../../actions/emails/getEmails";
import { updateContactEvents } from "../../../../../../../../reducers/inbox/contactEventsReducer";

const PreviousEmails = ({ email, setShowPreviousEmails }) => {
  const dispatch = useDispatch();

  const [cursor, setCursor] = useState();
  const [loading, setLoading] = useState(false);
  const [repliesCount, setRepliesCount] = useState(email.attributes.replies_count);

  const onClick = () => {
    if (loading || cursor === null) return;

    setLoading(true);
    setShowPreviousEmails(true);

    dispatch(
      getEmails({
        cursor,
        direction: "oldest",
        filter_by: "until_date",
        replies_count: repliesCount,
        thread_id: email.attributes.thread_id
      })
    )
      .then((res) => {
        if (res.meta?.cursor === null) {
          setCursor(null);
        } else if (res.meta?.cursor && res.email) {
          setCursor(res.email[res.meta.cursor].attributes.date);
          setRepliesCount(res.email[res.meta.cursor].attributes.replies_count);
        }
        if (res.email) dispatch(updateContactEvents(res));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  return (
    email.attributes.previous_emails_count > 0 &&
    (loading ? (
      "Loading..."
    ) : (
      <a onClick={onClick}>
        <b>{email.attributes.previous_emails_count} older</b>
      </a>
    ))
  );
};

PreviousEmails.propTypes = {
  email: PropTypes.instanceOf(Object).isRequired,
  setShowPreviousEmails: PropTypes.func.isRequired
};

export default PreviousEmails;
