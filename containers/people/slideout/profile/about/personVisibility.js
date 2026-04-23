import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../../../../config/url";
import TagInput from "../../../../../components/inputs/tagInput";
import SuspenseComponent from "../../../../../components/suspense";
import getAssignables from "../../../../../actions/organizations/getAssignables";
import VisibilitySkeleton from "../../../../../components/skeletons/people/tagsField";
import getPersonAssignables from "../../../../../actions/personAssignables/getPersonAssignables";
import createPersonAssignable from "../../../../../actions/personAssignables/createPersonAssignable";
import destroyPersonAssignable from "../../../../../actions/personAssignables/destroyPersonAssignable";
import { dispatchOtherReplay, stringifyUrlAndParams, assignablesToTagOptions } from "../../../../../lib/object";

const EMPTY_OBJECT = {};

const Component = ({
  auth,
  online,
  resource,
  getAssignables,
  getPersonAssignables,
  createPersonAssignable,
  destroyPersonAssignable
}) => {
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [assignables, setAssignables] = useState([]);
  const [inputAttributes, setInputAttributes] = useState({});

  const assignablesBaseUrl = useMemo(() => {
    return getPath("assignablesPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const getPersonAssignableSuggestions = useCallback(
    (name) => {
      if (!online || !name.trim().length) return;

      const url = stringifyUrlAndParams(assignablesBaseUrl, {
        query: name,
        query_type: "person",
        person_id: resource.id
      });

      getAssignables(url).then((response) => {
        const options = [];
        Object.values(response).forEach((assignableGroup) => {
          assignableGroup.forEach((assignable) => {
            options.push({
              id: assignable.id,
              name: assignable.name,
              type: assignable.data_type
            });
          });
        });
        setSuggestions(options);
      });
    },
    [online, assignablesBaseUrl, resource.id, getAssignables]
  );

  const debounceHandleAssignableSearch = useCallback(debounce(getPersonAssignableSuggestions, 300), [
    getPersonAssignableSuggestions
  ]);

  useEffect(() => {
    // Should only run once. Shouldn't run again once data has been fetched before.
    if (!online || !auth.organization?.id || !loading) return;

    getPersonAssignables({ person_id: resource.id })
      .then((response) => {
        setAssignables(assignablesToTagOptions(response));
      })
      .finally(() => setLoading(false));
  }, [online, loading, resource.id, getPersonAssignables, auth.organization?.id]);

  const enableInput = useCallback(() => setInputAttributes({}), []);

  const disableInput = useCallback(() => setInputAttributes({ disabled: "disabled" }), []);

  const onHandleDelete = useCallback(
    (index) => {
      if (!online) return;

      disableInput();
      dispatchOtherReplay(onHandleDelete, index);
      destroyPersonAssignable(assignables[index].id)
        .then(() => {
          setAssignables((state) =>
            state.reduce((acc, currentAssignable, i) => {
              if (index !== i) acc.push(currentAssignable);
              return acc;
            }, [])
          );
        })
        .finally(enableInput);
    },
    [assignables, destroyPersonAssignable, disableInput, enableInput, online]
  );

  const onHandleAddition = useCallback(
    (assignable) => {
      if (!online || !auth.organization?.id) return;

      disableInput();
      dispatchOtherReplay(onHandleAddition, assignable);

      if (assignable.id) {
        createPersonAssignable({
          person_id: resource.id,
          assignable_id: assignable.id,
          assignable_type: assignable.type
        })
          .then((response) => {
            setAssignables((state) => [...state, ...assignablesToTagOptions(response)]);
            setSuggestions((state) => state.filter((suggestion) => assignable.id !== suggestion.id));
          })
          .finally(enableInput);
      } else {
        enableInput();
      }
    },
    [online, resource.id, enableInput, disableInput, auth.organization?.id, createPersonAssignable]
  );

  const renderData = useCallback(
    () => (
      <TagInput
        allowNew
        tags={assignables}
        suggestions={suggestions}
        handleDelete={onHandleDelete}
        placeholder="Add Member or Team"
        handleAddition={onHandleAddition}
        inputAttributes={inputAttributes}
        getSuggestions={debounceHandleAssignableSearch}
      />
    ),
    [assignables, suggestions, onHandleDelete, inputAttributes, onHandleAddition, debounceHandleAssignableSearch]
  );

  const renderSkeleton = useCallback(() => <VisibilitySkeleton />, []);

  return (
    <>
      <div className="user-info-block">
        <b className="user-info-head">Manage Visibility</b>
      </div>

      <SuspenseComponent
        hasData
        auth={auth}
        component={renderData}
        skeleton={renderSkeleton}
        data={loading ? undefined : EMPTY_OBJECT}
      />
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getPersonAssignables: PropTypes.func.isRequired,
  createPersonAssignable: PropTypes.func.isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  destroyPersonAssignable: PropTypes.func.isRequired
};

export default connect(null, {
  getAssignables,
  getPersonAssignables,
  createPersonAssignable,
  destroyPersonAssignable
})(Component);
