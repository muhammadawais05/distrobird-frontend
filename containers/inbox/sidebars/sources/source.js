import PropTypes from "prop-types";
import { useDispatch } from "react-redux";

import getPath from "../../../../config/url";
import getModel from "../../../../config/modelMap";
import {
  replaceConversations,
  defaultConversationsParams,
  initialState as INITIAL_CONVERSATIONS_STATE
} from "../../../../reducers/inbox/conversationsReducer";
import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../../reducers/inbox/contactEventsReducer";
import { stringifyUrlAndParams } from "../../../../lib/object";
import { updateSelectedInbox } from "../../../../reducers/inbox/inboxesReducer";
import getConversations from "../../../../actions/conversations/getConversations";
import useLiteHandleConversationData from "../../../../components/hooks/inbox/conversations/useLiteHandleConversationData";

const Source = ({ auth, name, type, count, online, source, category, sourceId, categoryId, selectedInbox }) => {
  const dispatch = useDispatch();

  const { onLiteConversationData } = useLiteHandleConversationData({ selectedInbox });

  // fetch conversations list and dispatch to different store
  const onGetConversations = () => {
    if (!online) return;

    const newSelectedInbox = { type, category, categoryId, source, sourceId };

    dispatch(updateSelectedInbox(newSelectedInbox));

    const path = getPath("conversationsPath", { organization_id: auth.organization.id }).as;

    const params = {
      type,
      assignable_id: categoryId,
      assignable_type: getModel(category),
      ...defaultConversationsParams
    };

    if (source && sourceId) {
      params.sourceable_id = sourceId;
      params.sourceable_type = getModel(source);
    }

    dispatch(replaceConversations({ ...INITIAL_CONVERSATIONS_STATE, path, params }));
    dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE }));

    dispatch(getConversations(stringifyUrlAndParams(path, params)))
      .then((response) => {
        onLiteConversationData([{ ...response, loading: false }, newSelectedInbox]);
      })
      .catch();
  };

  const isSelected =
    !!selectedInbox &&
    `${category}${categoryId}${source}${sourceId}${type}` ===
      `${selectedInbox.category}${selectedInbox.categoryId}${selectedInbox.source}${selectedInbox.sourceId}${selectedInbox.type}`;

  return (
    <li className={`sidebar-menu-item${isSelected ? " is-active" : ""}`}>
      <a onClick={onGetConversations}>
        <span className="link-text">{name}</span> <span className="link-count">{count}</span>
      </a>
    </li>
  );
};

Source.defaultProps = {
  source: undefined,
  sourceId: undefined,
  selectedInbox: undefined
};

Source.propTypes = {
  source: PropTypes.string,
  sourceId: PropTypes.string,
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  count: PropTypes.number.isRequired,
  category: PropTypes.string.isRequired,
  categoryId: PropTypes.string.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Source;
