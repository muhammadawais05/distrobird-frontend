import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useCallback, useState } from "react";

import Sources from "../sources";
import getPath from "../../../../config/url";
import getModel from "../../../../config/modelMap";
import { stringifyUrlAndParams } from "../../../../lib/object";
import getNumbers from "../../../../actions/numbers/getNumbers";
import { updateInboxes } from "../../../../reducers/inbox/inboxesReducer";
import getEmailInboxes from "../../../../actions/emailInboxes/getEmailInboxes";

const Team = ({ team, auth, online, sources, selectedInbox }) => {
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);

  const [loadingEmails, setLoadingEmails] = useState(false);
  const [loadingNumbers, setLoadingNumbers] = useState(false);

  const [numbersCursor, setNumbersCursor] = useState("");
  const [emailInboxesCursor, setEmailInboxesCursor] = useState("");

  const getTeamEmailInboxes = useCallback(() => {
    if (!online || loadingEmails || emailInboxesCursor === null) return;

    setLoadingEmails(true);

    const path = getPath("emailInboxesPath", {
      organization_id: auth.organization.id
    }).route;

    const url = stringifyUrlAndParams(path, {
      per_page: 1, // 5
      assignable_id: team.id,
      cursor: emailInboxesCursor,
      assignable_type: getModel("team"),
      type: "for_assignable_email_inboxes"
    });

    dispatch(getEmailInboxes(url))
      .then((response) => {
        setEmailInboxesCursor(response.meta?.cursor);
        if (response.email_inbox) {
          dispatch(
            updateInboxes({
              category: "team",
              source: "email_inbox",
              category_id: team.id,
              data: response.email_inbox
            })
          );
        }
      })
      .finally(() => setLoadingEmails(false));
  }, [online, team.id, loadingEmails, dispatch, emailInboxesCursor, auth.organization?.id]);

  const getTeamNumbers = useCallback(() => {
    if (!online || loadingNumbers || numbersCursor === null) return;

    setLoadingNumbers(true);

    const path = getPath("numbersPath", {
      organization_id: auth.organization.id
    }).as;

    const url = stringifyUrlAndParams(path, {
      per_page: 1, // 5
      cursor: numbersCursor,
      assignable_id: team.id,
      type: "for_assignable_numbers",
      assignable_type: getModel("team")
    });

    dispatch(getNumbers(url))
      .then((response) => {
        setNumbersCursor(response.meta?.cursor);
        if (response.number) {
          dispatch(
            updateInboxes({
              source: "number",
              category: "team",
              category_id: team.id,
              data: response.number
            })
          );
        }
      })
      .finally(() => setLoadingNumbers(false));
  }, [online, team.id, dispatch, numbersCursor, loadingNumbers, auth.organization?.id]);

  const onClick = () => {
    if (show) {
      setLoadingEmails(false);
      setLoadingNumbers(false);
      setNumbersCursor("");
      setEmailInboxesCursor("");
      setShow(false);
    } else {
      setShow(true);
      getTeamNumbers();
      getTeamEmailInboxes();
    }
  };

  return (
    <>
      <li className={`sidebar-menu-item${show ? " is-active" : ""}`}>
        <div className="inbox-label label-four" style={{ backgroundColor: team.attributes.color_code }} />
        <a onClick={onClick}>
          <span className="link-text">{team.attributes.name}</span>
          <span className="link-count">{team.attributes.unread_conversations_count}</span>
        </a>
      </li>

      {show && (
        <ul className="sidebar-menu-inline">
          <Sources
            auth={auth}
            online={online}
            resource={team}
            category="team"
            sources={sources}
            getNumbers={getTeamNumbers}
            loadingEmails={loadingEmails}
            selectedInbox={selectedInbox}
            loadingNumbers={loadingNumbers}
            getEmailInboxes={getTeamEmailInboxes}
            canLoadMoreNumbers={numbersCursor !== null}
            canLoadMoreEmailInboxes={emailInboxesCursor !== null}
          />
        </ul>
      )}
    </>
  );
};

Team.defaultProps = {
  sources: undefined,
  selectedInbox: undefined
};

Team.propTypes = {
  online: PropTypes.bool.isRequired,
  sources: PropTypes.instanceOf(Object),
  selectedInbox: PropTypes.instanceOf(Object),
  team: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Team;
