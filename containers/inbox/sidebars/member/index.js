import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useCallback, useState, useEffect } from "react";

import Sources from "../sources";
import Source from "../sources/source";
import getPath from "../../../../config/url";
import getModel from "../../../../config/modelMap";
import {
  replaceConversations,
  defaultConversationsParams,
  initialState as INITIAL_CONVERSATIONS_STATE
} from "../../../../reducers/inbox/conversationsReducer";
import { stringifyUrlAndParams } from "../../../../lib/object";
import getNumbers from "../../../../actions/numbers/getNumbers";
import LineSkeleton from "../../../../components/skeletons/inbox/sidebar";
import getEmailInboxes from "../../../../actions/emailInboxes/getEmailInboxes";
import { setContactEventLoadingFalse } from "../../../../lib/resourceUtil/inbox";
import getConversations from "../../../../actions/conversations/getConversations";
import { updateInboxes, updateSelectedInbox } from "../../../../reducers/inbox/inboxesReducer";
import useLiteHandleConversationData from "../../../../components/hooks/inbox/conversations/useLiteHandleConversationData";

const Members = ({ auth, online, inboxes, selectedInbox }) => {
  const dispatch = useDispatch();

  const [loadingEmails, setLoadingEmails] = useState(false);
  const [loadingNumbers, setLoadingNumbers] = useState(false);

  const [numbersCursor, setNumbersCursor] = useState("");
  const [emailInboxesCursor, setEmailInboxesCursor] = useState("");

  const { onLiteConversationData } = useLiteHandleConversationData({ selectedInbox });

  const getMemberEmailInboxes = useCallback(() => {
    if (!online || loadingEmails || !auth.organization?.id || emailInboxesCursor === null) return;

    setLoadingEmails(true);

    const path = getPath("emailInboxesPath", { organization_id: auth.organization.id }).route;

    const url = stringifyUrlAndParams(path, {
      per_page: 5,
      cursor: emailInboxesCursor,
      assignable_id: auth.member.id,
      assignable_type: getModel("member"),
      type: "for_assignable_email_inboxes"
    });

    dispatch(getEmailInboxes(url))
      .then((response) => {
        setEmailInboxesCursor(response.meta?.cursor);
        if (response.email_inbox) {
          dispatch(
            updateInboxes({
              category: "member",
              source: "email_inbox",
              data: response.email_inbox,
              category_id: auth.member.id
            })
          );
        }
      })
      .finally(() => setLoadingEmails(false));
  }, [online, loadingEmails, dispatch, auth.member?.id, emailInboxesCursor, auth.organization?.id]);

  const getMemberNumbers = useCallback(() => {
    if (!online || loadingNumbers || !auth.organization?.id || numbersCursor === null) return;

    setLoadingNumbers(true);

    const path = getPath("numbersPath", { organization_id: auth.organization.id }).as;

    const url = stringifyUrlAndParams(path, {
      per_page: 5,
      cursor: numbersCursor,
      assignable_id: auth.member.id,
      type: "for_assignable_numbers",
      assignable_type: getModel("member")
    });

    dispatch(getNumbers(url))
      .then((response) => {
        console.log(response, "response");
        setNumbersCursor(response.meta?.cursor);
        if (response.number) {
          dispatch(
            updateInboxes({
              source: "number",
              category: "member",
              data: response.number,
              category_id: auth.member.id
            })
          );
        }
      })
      .finally(() => setLoadingNumbers(false));
  }, [online, dispatch, numbersCursor, loadingNumbers, auth.member?.id, auth.organization?.id]);

  useEffect(() => {
    if (!online || !auth.member?.id || selectedInbox) return;

    const newSelectedInbox = {
      category: "member",
      source: undefined,
      sourceId: undefined,
      categoryId: auth.member.id,
      type: "for_assigned_conversations"
    };

    dispatch(updateSelectedInbox(newSelectedInbox));

    const path = getPath("conversationsPath", { organization_id: auth.organization.id }).as;

    const params = { type: "for_assigned_conversations", ...defaultConversationsParams };

    dispatch(replaceConversations({ ...INITIAL_CONVERSATIONS_STATE, path, params, selectedConversation: null }));

    dispatch(getConversations(stringifyUrlAndParams(path, params)))
      .then((response) => {
        console.log("initial get conversations", response);
        onLiteConversationData([{ ...response, loading: false }, newSelectedInbox]);

        // NOTE: if no conversations on load, set contact events loading to false
        if (!response.conversation) setContactEventLoadingFalse();
      })
      .catch(() => setContactEventLoadingFalse());
  }, [online, dispatch, selectedInbox, auth.member?.id, onLiteConversationData, auth.organization?.id]);

  useEffect(() => {
    getMemberNumbers();
    getMemberEmailInboxes();
  }, [getMemberNumbers, getMemberEmailInboxes]);

  return (
    <div className=" sub-sidebar-section">
      <ul className="sub-sidebar-menu">
        <li className="sidebar-menu-head">Inbox</li>
        {!auth.member ? (
          <LineSkeleton rows={4} width={130} height={14} />
        ) : (
          <li className="sidebar-menu-item is-active">
            <div className="inbox-label label-four" style={{ backgroundColor: auth.user.attributes.color_code }} />
            <a>
              <span className="link-text">You</span> <span className="link-count">873</span>
            </a>
          </li>
        )}
        {!auth.member ? null : (
          <ul className="sidebar-menu-inline">
            <Source
              count={13}
              auth={auth}
              online={online}
              category="member"
              name="Assigned to me"
              categoryId={auth.member.id}
              selectedInbox={selectedInbox}
              type="for_assigned_conversations"
            />

            <Source
              count={11}
              auth={auth}
              online={online}
              name="@mentioned"
              category="member"
              categoryId={auth.member.id}
              selectedInbox={selectedInbox}
              type="for_mentioned_conversations"
            />

            <Sources
              auth={auth}
              online={online}
              category="member"
              resource={auth.member}
              getNumbers={getMemberNumbers}
              loadingEmails={loadingEmails}
              selectedInbox={selectedInbox}
              loadingNumbers={loadingNumbers}
              getEmailInboxes={getMemberEmailInboxes}
              canLoadMoreNumbers={numbersCursor !== null}
              sources={inboxes[`member-${auth.member.id}`]}
              canLoadMoreEmailInboxes={emailInboxesCursor !== null}
            />
          </ul>
        )}
      </ul>
      <hr />
    </div>
  );
};

Members.defaultProps = {
  selectedInbox: undefined
};

Members.propTypes = {
  online: PropTypes.bool.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  inboxes: PropTypes.instanceOf(Object).isRequired
};

export default Members;
