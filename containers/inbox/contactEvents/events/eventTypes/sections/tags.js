import PropTypes from "prop-types";
import debounce from "lodash/debounce";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import {
  omitObjectKey,
  parse422Errors,
  addIdToObjArray,
  dispatchOtherReplay,
  removeIdsFromObjArray,
  stringifyUrlAndParams,
  combineResourceObjects
} from "../../../../../../lib/object";
import getPath from "../../../../../../config/url";
import Image from "../../../../../../components/image";
import closeImage from "../../../../../../public/images/close.svg";
import { createTag, getTags } from "../../../../../../actions/tags";
import TagInput from "../../../../../../components/inputs/tagInput";
import { updateContactEvents } from "../../../../../../reducers/inbox/contactEventsReducer";
import { updateConversations } from "../../../../../../reducers/inbox/conversationsReducer";
import createContactEventTag from "../../../../../../actions/contactEventTags/createContactEventTag";
import destroyContactEventTag from "../../../../../../actions/contactEventTags/destroyContactEventTag";

const Tags = ({ tag, auth, online, openTag, contactEvent, tagSuggestions, contactEventTag, lastContactEvent }) => {
  const dispatch = useDispatch();

  const hasSuggestions = useRef(false);
  const [error, setError] = useState(null); // todo

  const [suggestions, setSuggestions] = useState([]);
  const [inputAttributes, setInputAttributes] = useState({});

  // todo I need to test with David the styling for disabled option
  const getSuggestionObject = useCallback(
    (id, name) => ({
      id,
      name,
      disabled: (contactEvent.attributes.contact_event_tag_ids || []).includes(parseInt(id, 10))
    }),
    [contactEvent.attributes.contact_event_tag_ids]
  );

  useEffect(() => {
    if (!hasSuggestions.current && !suggestions.length && tagSuggestions.length) {
      hasSuggestions.current = true;
      setSuggestions(tagSuggestions.map(({ id, name }) => getSuggestionObject(id, name)));
    }
  }, [tagSuggestions, suggestions, getSuggestionObject]);

  const tags = useMemo(
    () =>
      Object.values(
        (contactEvent.attributes.contact_event_tag_ids || []).reduce((acc, id) => {
          const _tag = tag[contactEventTag[id].attributes.tag_id];
          acc[_tag.id] = {
            id: _tag.id,
            contactEventTagId: id,
            hasDisplayName: !!_tag.attributes.display_name,
            name: _tag.attributes.display_name || _tag.attributes.name
          };
          return acc;
        }, {})
      ),
    [contactEvent, contactEventTag, tag]
  );

  const getTagSuggestions = useCallback(
    (name) => {
      if (!online || !auth.organization?.id || !name.trim().length) return;

      hasSuggestions.current = true;

      const path = getPath("tagsPath", { organization_id: auth.organization.id }).as;

      const tagsUrl = stringifyUrlAndParams(path, {
        name,
        tag_type: "message",
        type: "for_like_name"
      });

      dispatch(getTags(tagsUrl, false))
        .then((response) => {
          let newSuggestions = [];
          if (response.data.data) {
            newSuggestions = response.data.data.map(({ id, attributes }) =>
              getSuggestionObject(id, attributes.display_name || attributes.name)
            );
          }
          setSuggestions(newSuggestions);
        })
        .catch();
    },
    [online, auth.organization?.id, dispatch, getSuggestionObject]
  );

  const debounceHandleTagSearch = useCallback(debounce(getTagSuggestions, 300), [getTagSuggestions]);

  const enableInput = () => setInputAttributes({});

  const disableInput = () => setInputAttributes({ disabled: "disabled" });

  const onHandleDelete = (index) => {
    if (!online || !auth.organization?.id) return;

    const tagToRemove = tags[index];
    if (tagToRemove.hasDisplayName) return;

    disableInput();
    // dispatchOtherReplay(onHandleDelete, index);

    dispatch(destroyContactEventTag(tagToRemove.contactEventTagId))
      .then((res) => {
        dispatch(
          updateContactEvents({
            contact_event_tag: omitObjectKey(contactEventTag, tagToRemove.contactEventTagId),
            contact_event: {
              [contactEvent.id]: removeIdsFromObjArray(
                [tagToRemove.contactEventTagId],
                "contact_event_tag_ids",
                contactEvent
              )
            }
          })
        );

        // update the conversation section
        if (res.contact_event) {
          const resContactEvent = Object.values(res.contact_event)[0];
          if (resContactEvent.id === lastContactEvent.id) {
            dispatch(
              updateConversations({
                contact_event: combineResourceObjects(
                  { [lastContactEvent.id]: lastContactEvent },
                  { [lastContactEvent.id]: resContactEvent }
                )
              })
            );
          }
        }
      })
      .catch()
      .finally(() => enableInput());
  };

  const parseResponse = (res) => {
    const payload = {
      tag: res.tag,
      contact_event_tag: res.contact_event_tag
    };
    const newContactEventTag = Object.values(res.contact_event_tag)[0];
    const updatedContactEvent = addIdToObjArray(
      parseInt(newContactEventTag.id, 10),
      "contact_event_tag_ids",
      contactEvent,
      null
    );
    if (updatedContactEvent)
      payload.contact_event = {
        [newContactEventTag.id]: updatedContactEvent
      };
    dispatch(updateContactEvents(payload));

    // update the conversation section
    if (res.contact_event) {
      const resContactEvent = Object.values(res.contact_event)[0];
      if (resContactEvent.id === lastContactEvent.id) {
        dispatch(
          updateConversations({
            tag: res.tag,
            contact_event: combineResourceObjects(
              { [lastContactEvent.id]: lastContactEvent },
              { [lastContactEvent.id]: resContactEvent }
            )
          })
        );
      }
    }

    // remove the new tag from suggestions
    const newTag = res.tag[newContactEventTag.attributes.tag_id];
    setSuggestions(suggestions.filter((suggestion) => newTag.id !== suggestion.id));
  };

  const onSubmit = (newTag) => {
    return dispatch(
      createTag({
        name: newTag.name,
        tag_type: "message",
        contact_event_id: contactEvent.id
      })
    )
      .then((res) => parseResponse(res))
      .catch((err) => parse422Errors(err, setError))
      .finally(() => enableInput());
  };

  const onHandleAddition = (newTag) => {
    if (
      !online ||
      !auth.organization?.id ||
      (newTag.id && (contactEvent.attributes.contact_event_tag_ids || []).includes(parseInt(newTag.id, 10)))
    )
      return;

    disableInput();

    // dispatchOtherReplay(onHandleAddition, tag);

    if (newTag.id) {
      dispatch(
        createContactEventTag({
          tag_id: newTag.id,
          contact_event_id: contactEvent.id
        })
      )
        .then((res) => parseResponse(res))
        .catch()
        .finally(() => enableInput());
    } else {
      onSubmit(newTag);
    }
  };

  const tagComponent = ({ tag: _tag, removeButtonText, onDelete }) => {
    return (
      <div
        key={_tag.id}
        title={_tag.hasDisplayName ? "" : removeButtonText}
        className={`tag-block${_tag.hasDisplayName ? " static" : ""}`}
      >
        <div className="tag-text">{_tag.name}</div>
        {!_tag.hasDisplayName && <Image alt="" onClick={onDelete} className="tag-close-icon" src={closeImage} />}
      </div>
    );
  };

  // todo: add permissions .. we should build permissions all the way at the top like tagSuggestions.. so we don't have to create permission
  // todo: object for each event instance
  return openTag || (contactEvent.attributes.contact_event_tag_ids || []).length ? (
    <div className="conversation-tag-wrapper">
      <TagInput
        allowNew
        tags={tags}
        placeholder="Add tags"
        suggestions={suggestions}
        tagComponent={tagComponent}
        handleDelete={onHandleDelete}
        handleAddition={onHandleAddition}
        inputAttributes={inputAttributes}
        getSuggestions={debounceHandleTagSearch}
      />
    </div>
  ) : null;
};

Tags.defaultProps = {
  tag: undefined,
  contactEventTag: undefined
};

Tags.propTypes = {
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  openTag: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactEventTag: PropTypes.instanceOf(Object),
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  tagSuggestions: PropTypes.instanceOf(Array).isRequired,
  lastContactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Tags;
