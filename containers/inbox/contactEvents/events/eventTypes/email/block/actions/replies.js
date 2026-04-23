import dayjs from "dayjs";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useCallback } from "react";

import getEmails from "../../../../../../../../actions/emails/getEmails";
import Dropdown from "../../../../../../../../components/dropdowns/dropdown";
import { updateContactEvents } from "../../../../../../../../reducers/inbox/contactEventsReducer";

const Replies = ({ email, setShowReplies }) => {
  const dispatch = useDispatch();

  const [cursor, setCursor] = useState();
  const [loading, setLoading] = useState(false);
  const [repliesCount, setRepliesCount] = useState(email.attributes.replies_count);

  const onRepliesClick = () => {
    if (loading || cursor === null) return;

    setLoading(true);
    setShowReplies(true);

    dispatch(
      getEmails({
        cursor,
        direction: "newest",
        filter_by: "from_date",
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

  const trigger = useCallback(
    ({ onClick }) => {
      return email.attributes.opened_count > 0 ? (
        <div onClick={onClick} className="dropdown-trigger" aria-haspopup="true" aria-controls="dropdown-menu3">
          <i className="far fa-eye" />
          <span> {email.attributes.opened_count}</span>
        </div>
      ) : null;
    },
    [email.attributes.opened_count]
  );

  const child = useCallback(() => {
    const events = email.attributes.opened_recents.map((item) => {
      return { timestamp: item.timestamp, event: "Opened", id: `Opened ${item.id}` };
    });

    email.attributes.link_clicked_recents.forEach((item) => {
      events.push({
        event: "Link clicked",
        timestamp: item.timestamp,
        id: `Link Clicked ${item.id}`,
        link: email.attributes.link_clicked_data[item.link_index].url
      });
    });

    events.sort((a, b) => b.timestamp - a.timestamp);

    // TODO: should we track by default?? ask edwin

    return (
      <div className="dropdown-content">
        <div className="dropdown-item head">
          <span className="blue">
            <i className="fas fa-check fa-sm" />
            Seen {pluralize("time", email.attributes.opened_count, true)}
          </span>
        </div>
        <hr className="dropdown-divider" />
        <div className="dropdown-menu-body">
          {events.length === 0
            ? "No events yet..."
            : events.map((item) => {
                return (
                  <div key={item.id} className="dropdown-item ">
                    <div className="level">
                      <div className="level-left">
                        <div className="level-item date-seen">{dayjs(item.timestamp).format("MMM D")}</div>
                        <div className="level-item time-seen"> {dayjs(item.timestamp).format("m:ssa")}</div>
                      </div>
                      <div className="level-right">
                        <div className="level-item action-taken">{item.event}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    );
  }, [
    email.attributes.opened_count,
    email.attributes.opened_recents,
    email.attributes.link_clicked_data,
    email.attributes.link_clicked_recents
  ]);

  // opened_recents link_clicked_data link_clicked_recents

  return (
    <div className="tag-acw-wrapper">
      <div className="acw-seen-wrapper">
        {email.attributes.replies_count > 0 &&
          (loading ? (
            "Loading..."
          ) : (
            <a onClick={onRepliesClick}>
              <b>{email.attributes.replies_count} newer</b>
            </a>
          ))}

        <div className="dropdown conversation-seen-indicator">
          <Dropdown
            Child={child}
            Trigger={trigger}
            contentWrapperClassName="dropdown-menu seen-indicator-details is-opened"
          />
        </div>
      </div>
    </div>
  );
};

Replies.propTypes = {
  setShowReplies: PropTypes.func.isRequired,
  email: PropTypes.instanceOf(Object).isRequired
};

export default Replies;
