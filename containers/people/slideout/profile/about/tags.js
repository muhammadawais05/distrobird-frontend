import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Form, Field } from "react-final-form";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../../../../config/url";
import TagInput from "../../../../../components/inputs/tagInput";
import { getTags, createTag } from "../../../../../actions/tags";
import SuspenseComponent from "../../../../../components/suspense";
import TagsSkeleton from "../../../../../components/skeletons/people/tagsField";
import createPersonTag from "../../../../../actions/personTags/createPersonTag";
import destroyPersonTag from "../../../../../actions/personTags/destroyPersonTag";
import { parse422Errors, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../../lib/object";

const EMPTY_OBJECT = {};

const Component = ({ auth, online, getTags, resource, createTag, createPersonTag, destroyPersonTag }) => {
  const submit = useRef();
  const newTag = useRef();

  const [tags, setTags] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [inputAttributes, setInputAttributes] = useState({});

  const baseUrl = useMemo(() => {
    return getPath("tagsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const fetchData = useCallback(
    (url, callback) => {
      return getTags(url, false).then((response) => {
        let options = [];
        if (response.data.data) {
          options = response.data.data.map((item) => ({
            id: item.id,
            name: item.attributes.name
          }));
        }
        callback(options);
      });
    },
    [getTags]
  );

  const getTagSuggestions = useCallback(
    (name) => {
      if (!online || !name.trim().length) return;

      const url = stringifyUrlAndParams(baseUrl, {
        name,
        tag_type: "person",
        person_id: resource.id,
        type: "for_new_tags_for_person"
      });
      fetchData(url, setSuggestions);
    },
    [online, baseUrl, resource.id, fetchData]
  );

  const debounceHandleTagSearch = useCallback(debounce(getTagSuggestions, 300), [getTagSuggestions]);

  useEffect(() => {
    // Should only run once. Shouldn't run again once data has been fetched before.
    if (!online || !auth.organization?.id || !baseUrl || !loading) return;

    const url = stringifyUrlAndParams(baseUrl, {
      per_page: "all",
      tag_type: "person",
      person_id: resource.id,
      type: "for_person_tags"
    });
    fetchData(url, setTags).finally(() => setLoading(false));
  }, [loading, online, auth.organization?.id, resource.id, fetchData, baseUrl]);

  const enableInput = useCallback(() => setInputAttributes({}), []);

  const disableInput = useCallback(() => setInputAttributes({ disabled: "disabled" }), []);

  const onHandleAddition = useCallback(
    (tag) => {
      if (!online || !auth.organization?.id) return;

      disableInput();
      dispatchOtherReplay(onHandleAddition, tag);

      if (tag.id) {
        createPersonTag({ tag_id: tag.id, person_id: resource.id })
          .then(() => {
            setTags((state) => [...state, tag]);
            setSuggestions((state) => state.filter((suggestion) => tag.id !== suggestion.id));
          })
          .finally(enableInput);
      } else {
        newTag.current = tag;
        submit.current(new Event("submit", { cancelable: true }));
      }
    },
    [online, enableInput, resource.id, disableInput, createPersonTag, auth.organization?.id]
  );

  const onHandleDelete = useCallback(
    (index) => {
      disableInput();
      dispatchOtherReplay(onHandleAddition, index);
      destroyPersonTag({ tag_id: tags[index].id, person_id: resource.id })
        .then(() => {
          setTags((state) =>
            state.reduce((acc, currentTag, i) => {
              if (index !== i) acc.push(currentTag);
              return acc;
            }, [])
          );
        })
        .finally(enableInput);
    },
    [tags, enableInput, resource.id, disableInput, onHandleAddition, destroyPersonTag]
  );

  const onSubmit = useCallback(() => {
    return createTag({
      tag_type: "person",
      person_id: resource.id,
      name: newTag.current.name
    })
      .then((res) => {
        if (res.tag) {
          const tag = Object.values(res.tag)[0];
          setTags((state) => [...state, { id: tag.id, name: tag.attributes.name }]);
        }
      })
      .catch((err) => parse422Errors(err, setError))
      .finally(enableInput);
  }, [createTag, enableInput, resource.id]);

  // Could use TagInput without a form but used a form so I can use the error display
  const renderData = useCallback(
    () => (
      <>
        {error?.detail && <p className="error-toast">{error.detail}</p>}
        <Form
          onSubmit={onSubmit}
          subscription={EMPTY_OBJECT}
          render={({ handleSubmit }) => {
            submit.current = handleSubmit;
            return (
              <form onSubmit={handleSubmit}>
                <Field
                  allowNew
                  name="name"
                  tags={tags}
                  component={TagInput}
                  placeholder="Add tag"
                  suggestions={suggestions}
                  handleDelete={onHandleDelete}
                  handleAddition={onHandleAddition}
                  inputAttributes={inputAttributes}
                  getSuggestions={debounceHandleTagSearch}
                />
              </form>
            );
          }}
        />
      </>
    ),
    [
      tags,
      onSubmit,
      suggestions,
      error?.detail,
      onHandleDelete,
      inputAttributes,
      onHandleAddition,
      debounceHandleTagSearch
    ]
  );

  const renderSkeleton = useCallback(() => <TagsSkeleton />, []);

  return (
    <>
      <div className="user-info-block">
        <b className="user-info-head">Tags</b>
      </div>
      <SuspenseComponent
        hasData
        auth={auth}
        component={renderData}
        skeleton={renderSkeleton}
        // while EMPTY_OBJECT will not make SuspenseComponent re-render, component will since the function will be regenerated when this component changes
        data={loading ? undefined : EMPTY_OBJECT}
      />
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  getTags: PropTypes.func.isRequired,
  createTag: PropTypes.func.isRequired,
  createPersonTag: PropTypes.func.isRequired,
  destroyPersonTag: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getTags,
  createTag,
  createPersonTag,
  destroyPersonTag
})(Component);
