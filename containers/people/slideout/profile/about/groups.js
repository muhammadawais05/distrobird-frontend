import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Form, Field } from "react-final-form";

import getPath from "../../../../../config/url";
import getGroups from "../../../../../actions/groups/getGroups";
import TagInput from "../../../../../components/inputs/tagInput";
import SuspenseComponent from "../../../../../components/suspense";
import createGroup from "../../../../../actions/groups/createGroup";
import GroupsSkeleton from "../../../../../components/skeletons/people/tagsField";
import createGroupPeople from "../../../../../actions/groupPeople/createGroupPeople";
import destroyGroupPeople from "../../../../../actions/groupPeople/destroyGroupPeople";
import { parse422Errors, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../../lib/object";

const EMPTY_OBJECT = {};

const Component = ({
  auth,
  online,
  resource,
  getGroups,
  createGroup,
  canModifyGroup,
  createGroupPeople,
  destroyGroupPeople
}) => {
  const submit = useRef();
  const newGroup = useRef();

  const [groups, setGroups] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [inputAttributes, setInputAttributes] = useState(canModifyGroup ? {} : { disabled: "disabled" });

  const baseUrl = useMemo(() => {
    return getPath("groupsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const fetchData = useCallback(
    (url, callback) => {
      return getGroups(url, false).then((response) => {
        let options = [];
        if (response.data) {
          options = response.data.map((item) => ({
            id: item.id,
            name: item.attributes.name
          }));
        }
        callback(options);
      });
    },
    [getGroups]
  );

  const getGroupSuggestions = useCallback(
    (name) => {
      if (!online || !name.trim().length) return;

      const url = stringifyUrlAndParams(baseUrl, {
        name,
        person_id: resource.id,
        type: "for_new_groups_for_person"
      });
      fetchData(url, setSuggestions);
    },
    [online, baseUrl, resource.id, fetchData]
  );

  const debounceHandleGroupSearch = useCallback(debounce(getGroupSuggestions, 300), [getGroupSuggestions]);

  useEffect(() => {
    // Should only run once. Shouldn't run again once data has been fetched before.
    if (!online || !auth.organization?.id || !baseUrl || !loading) return;

    const url = stringifyUrlAndParams(baseUrl, {
      per_page: "all",
      person_id: resource.id,
      type: "for_person_groups"
    });
    fetchData(url, setGroups).finally(() => setLoading(false));
  }, [loading, online, auth.organization?.id, resource.id, fetchData, baseUrl]);

  const enableInput = useCallback(
    () => setInputAttributes(canModifyGroup ? {} : { disabled: "disabled" }),
    [canModifyGroup]
  );

  const disableInput = useCallback(() => setInputAttributes({ disabled: "disabled" }), []);

  useEffect(enableInput, [enableInput]);

  const onHandleAddition = useCallback(
    (group) => {
      if (!online || !auth.organization?.id || !canModifyGroup) return;

      disableInput();
      dispatchOtherReplay(onHandleAddition, group);

      if (group.id) {
        createGroupPeople({ group_ids: [group.id], people_ids: [resource.id] })
          .then(() => {
            setGroups((state) => [...state, group]);
            setSuggestions((state) => state.filter((suggestion) => group.id !== suggestion.id));
          })
          .finally(() => enableInput());
      } else {
        newGroup.current = group;
        submit.current(new Event("submit", { cancelable: true }));
      }
    },
    [online, enableInput, resource.id, disableInput, canModifyGroup, createGroupPeople, auth.organization?.id]
  );

  const onHandleDelete = useCallback(
    (index) => {
      if (!canModifyGroup) return;

      disableInput();
      dispatchOtherReplay(onHandleDelete, index);
      destroyGroupPeople({
        people_ids: [resource.id],
        group_id: groups[index].id
      })
        .then(() => {
          setGroups((state) =>
            state.reduce((acc, currentGroup, i) => {
              if (index !== i) acc.push(currentGroup);
              return acc;
            }, [])
          );
        })
        .finally(enableInput);
    },
    [groups, enableInput, resource.id, disableInput, canModifyGroup, destroyGroupPeople]
  );

  const onSubmit = useCallback(() => {
    return createGroup({
      name: newGroup.current.name,
      people_ids: [resource.id]
    })
      .then((res) => {
        if (res.group) {
          const group = Object.values(res.group)[0];
          setGroups((state) => [...state, { id: group.id, name: group.attributes.name }]);
        }
      })
      .catch((err) => parse422Errors(err, setError))
      .finally(enableInput);
  }, [createGroup, enableInput, resource.id]);

  // NOTE: Could use TagInput without a form but used a form so I can use the error display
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
                  tags={groups}
                  component={TagInput}
                  placeholder="Add group"
                  suggestions={suggestions}
                  handleDelete={onHandleDelete}
                  handleAddition={onHandleAddition}
                  inputAttributes={inputAttributes}
                  getSuggestions={debounceHandleGroupSearch}
                />
              </form>
            );
          }}
        />
      </>
    ),
    [
      groups,
      onSubmit,
      suggestions,
      error?.detail,
      onHandleDelete,
      inputAttributes,
      onHandleAddition,
      debounceHandleGroupSearch
    ]
  );

  const renderSkeleton = useCallback(() => <GroupsSkeleton />, []);

  return (
    <>
      <div className="user-info-block">
        <b className="user-info-head">Groups</b>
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
  getGroups: PropTypes.func.isRequired,
  canModifyGroup: PropTypes.bool.isRequired,
  createGroupPeople: PropTypes.func.isRequired,
  destroyGroupPeople: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getGroups,
  createGroup,
  createGroupPeople,
  destroyGroupPeople
})(Component);
