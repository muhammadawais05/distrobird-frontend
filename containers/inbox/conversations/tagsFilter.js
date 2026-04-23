import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import debounce from "lodash/debounce";
import { useCallback, useState } from "react";

import getPath from "../../../config/url";
import { getTags } from "../../../actions/tags"; // TODO should I scope the tag search here by type? hard to say
import {
  replaceConversations,
  initialState as INITIAL_CONVERSATIONS_STATE
} from "../../../reducers/inbox/conversationsReducer";
import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../reducers/inbox/contactEventsReducer";
import TagInput from "../../../components/inputs/tagInput";
import { stringifyUrlAndParams } from "../../../lib/object";
import Dropdown from "../../../components/dropdowns/dropdown";
import getConversations from "../../../actions/conversations/getConversations";

const Body = ({ auth, path, tags, online, selectedInbox, conversationsParams, afterConversationData }) => {
  const dispatch = useDispatch();

  const [suggestions, setSuggestions] = useState([]);

  const getTagSuggestions = useCallback(
    (name) => {
      if (!online || !auth.organization?.id || !name.trim().length) return;

      const newPath = getPath("tagsPath", {
        organization_id: auth.organization.id
      }).as;

      const tagsUrl = stringifyUrlAndParams(newPath, {
        name,
        tag_type: "message",
        type: "for_like_name"
      });

      dispatch(getTags(tagsUrl, false)).then((response) => {
        let newSuggestions = [];
        if (response.data.data) {
          newSuggestions = response.data.data.map((item) => ({
            id: item.id,
            disabled: !!tags[item.id],
            name: item.attributes.display_name || item.attributes.name
          }));
        }
        setSuggestions(newSuggestions);
      });
    },
    [online, auth.organization?.id, dispatch, tags]
  );

  const debounceHandleTagSearch = useCallback(debounce(getTagSuggestions, 300), [getTagSuggestions]);

  const loadConversations = (newTags) => {
    const newSuggestions = suggestions.map((item) => ({ ...item, disabled: !!newTags[item.id] }));

    setSuggestions(newSuggestions);

    const newParams = { ...conversationsParams, cursor: undefined, tag_ids: Object.keys(newTags) };

    dispatch(replaceConversations({ ...INITIAL_CONVERSATIONS_STATE, params: newParams, filterTags: newTags }));

    dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, loading: false }));

    dispatch(getConversations(stringifyUrlAndParams(path, newParams))).then((res) => {
      afterConversationData(res, selectedInbox);
    });
  };

  const onHandleAddition = (tag) => loadConversations({ ...tags, [tag.id]: tag });

  const onHandleDelete = (index) => {
    const newTags = Object.values(tags).reduce((acc, currentTag, i) => {
      if (index !== i) acc[currentTag.id] = currentTag;
      return acc;
    }, {});

    loadConversations(newTags);
  };

  return (
    <div className="dropdown-content">
      <div className="dropdown-item head">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <span className="blue">
                <i className="fas fa-check fa-sm" />
                Filter by tags
              </span>
            </div>
          </div>
        </div>
      </div>
      <hr className="dropdown-divider" />
      <div className="dropdown-item input-group">
        <TagInput
          placeholder="Add tags"
          suggestions={suggestions}
          tags={Object.values(tags)} // todo memoize this
          handleDelete={onHandleDelete}
          handleAddition={onHandleAddition}
          getSuggestions={debounceHandleTagSearch}
        />
      </div>
      <div className="dropdown-menu-body" />
    </div>
  );
};

Body.propTypes = {
  path: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  tags: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  afterConversationData: PropTypes.func.isRequired,
  selectedInbox: PropTypes.instanceOf(Object).isRequired,
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

const TagsFilter = ({ auth, path, tags, online, selectedInbox, conversationsParams, afterConversationData }) => {
  const numOfTags = Object.keys(tags).length;

  const child = useCallback(() => {
    return (
      <Body
        path={path}
        auth={auth}
        tags={tags}
        online={online}
        selectedInbox={selectedInbox}
        conversationsParams={conversationsParams}
        afterConversationData={afterConversationData}
      />
    );
  }, [auth, online, conversationsParams, path, selectedInbox, afterConversationData, tags]);

  const trigger = useCallback(
    ({ onClick }) => (
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="true"
        aria-controls="dropdown-menu3"
        className="button is-outlined dropdown-trigger"
      >
        <span>Filter by tags{numOfTags ? ` (${numOfTags})` : ""}</span>
        <span className="icon is-small">
          <i className="fas fa-angle-down" aria-hidden="true" />
        </span>
      </button>
    ),
    [numOfTags]
  );

  return (
    <div className="header-action dropdown tags">
      <Dropdown
        Child={child}
        Trigger={trigger}
        contentWrapperClassName="dropdown-menu assign-conversation left is-opened"
      />
    </div>
  );
};

TagsFilter.propTypes = {
  path: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  tags: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  afterConversationData: PropTypes.func.isRequired,
  selectedInbox: PropTypes.instanceOf(Object).isRequired,
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

export default TagsFilter;
