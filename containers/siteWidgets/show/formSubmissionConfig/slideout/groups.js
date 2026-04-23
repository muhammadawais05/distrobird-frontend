import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Form, Field } from "react-final-form";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../../../../config/url";
import Image from "../../../../../components/image";
import getGroups from "../../../../../actions/groups/getGroups";
import TagInput from "../../../../../components/inputs/tagInput";
import SuspenseComponent from "../../../../../components/suspense";
import LineSkeleton from "../../../../../components/skeletons/common/line";
import tooltipIconImage from "../../../../../public/images/tooltip-icon.svg";
import getFormGroups from "../../../../../actions/formSubmissionFormGroup/getFormGroups";
import createFormGroup from "../../../../../actions/formSubmissionFormGroup/createFormGroup";
import { parse422Errors, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../../lib/object";
import createFormSubmissionFormGroup from "../../../../../actions/formSubmissionFormGroup/createFormSubmissionFormGroup";
import destroyFormSubmissionFormGroup from "../../../../../actions/formSubmissionFormGroup/destroyFormSubmissionFormGroup";

const EMPTY_OBJECT = {};

const Component = ({
  auth,
  online,
  getGroups,
  getFormGroups,
  createFormGroup,
  formSubmissionFormId,
  createFormSubmissionFormGroup,
  destroyFormSubmissionFormGroup
}) => {
  const submit = useRef();
  const newGroup = useRef();

  const [groups, setGroups] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formGroups, setFormGroups] = useState({});
  const [suggestions, setSuggestions] = useState([]);
  const [inputAttributes, setInputAttributes] = useState({});

  const baseUrl = useMemo(() => {
    return getPath("formSubmissionFormGroupsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const groupsUrl = useMemo(() => {
    return getPath("groupsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const enableInput = useCallback(() => setInputAttributes({}), []);

  const disableInput = useCallback(() => setInputAttributes({ disabled: "disabled" }), []);

  const getGroupSuggestions = useCallback(
    (name) => {
      if (!online || !name.trim().length) return;

      const url = stringifyUrlAndParams(groupsUrl, {
        name,
        form_submission_form_id: formSubmissionFormId,
        type: "for_new_groups_for_form_submission_form"
      });
      getGroups(url, false).then((response) => {
        let options = [];
        if (response.data) {
          options = response.data.map((item) => ({
            id: item.id,
            name: item.attributes.name
          }));
        }
        setSuggestions(options);
      });
    },
    [formSubmissionFormId, getGroups, groupsUrl, online]
  );

  const debounceHandleGroupSearch = useCallback(debounce(getGroupSuggestions, 300), [getGroupSuggestions]);

  const fetchData = useCallback(
    (url) => {
      return getFormGroups(url).then((response) => {
        setGroups(Object.values(response.group || {}).map((group) => group.attributes));
        setFormGroups(response.form_submission_form_group || {});
      });
    },
    [getFormGroups]
  );

  useEffect(() => {
    // Note: Should only run once. Shouldn't run again once data has been fetched before.
    if (!online || !auth.organization?.id || !baseUrl || !loading) return;

    const url = stringifyUrlAndParams(baseUrl, {
      form_submission_form_id: formSubmissionFormId
    });
    fetchData(url).finally(() => setLoading(false));
  }, [online, loading, baseUrl, fetchData, formSubmissionFormId, auth.organization?.id]);

  const onHandleAddition = useCallback(
    (group) => {
      if (!online || !auth.organization.id) return;

      disableInput();
      dispatchOtherReplay(onHandleAddition, group);

      if (group.id) {
        createFormSubmissionFormGroup({
          group_id: group.id,
          form_submission_form_id: formSubmissionFormId
        })
          .then((res) => {
            setFormGroups({ ...formGroups, ...res.form_submission_form_group });
            setGroups([...groups, group]);
            setSuggestions(suggestions.filter((suggestion) => group.id !== suggestion.id));
          })
          .finally(() => enableInput());
      } else {
        newGroup.current = group;
        submit.current(new Event("submit", { cancelable: true }));
      }
    },
    [
      online,
      groups,
      formGroups,
      suggestions,
      enableInput,
      disableInput,
      formSubmissionFormId,
      auth.organization?.id,
      createFormSubmissionFormGroup
    ]
  );

  const onHandleDelete = useCallback(
    (index) => {
      disableInput();
      dispatchOtherReplay(onHandleDelete, index);

      const groupId = groups[index].id;
      const formGroupsArray = Object.values(formGroups);
      const { id } = formGroupsArray.filter(
        (formGroup) => Number(formGroup.attributes.group_id) === Number(groupId)
      )[0];

      destroyFormSubmissionFormGroup(id)
        .then(() => {
          const newGroups = groups.reduce((acc, currentGroup, i) => {
            if (index !== i) acc.push(currentGroup);
            return acc;
          }, []);
          setGroups(newGroups);
          const newFormGroups = { ...formGroups };
          delete newFormGroups[id];
          setFormGroups(newFormGroups);
        })
        .finally(() => enableInput());
    },
    [groups, formGroups, enableInput, disableInput, destroyFormSubmissionFormGroup]
  );

  const onSubmit = useCallback(() => {
    return createFormGroup({
      name: newGroup.current.name,
      form_submission_form_id: formSubmissionFormId
    })
      .then((res) => {
        if (res.group) {
          setFormGroups({ ...formGroups, ...res.form_submission_form_group });
          const group = Object.values(res.group)[0];
          setGroups([...groups, { id: group.id, name: group.attributes.name }]);
        }
      })
      .catch((err) => parse422Errors(err, setError))
      .finally(() => enableInput());
  }, [groups, formSubmissionFormId, formGroups, createFormGroup, enableInput]);

  // Note: Could use TagInput without a form but used a form so I can use the error display
  const renderData = () => (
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
  );

  const renderSkeleton = () => <LineSkeleton height={25} width={150} />;

  return (
    <>
      <div className="input-group">
        <label className="input-label" htmlFor="widget-submission-grp-pref">
          <span className="label-text">Add submissions to group</span>
          <div className="tooltip-group is-short">
            <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
            <div className="tooltip-content">
              Map submissions from this form to a dedicated group for easy segmentation.
              <div className="tooltip-content-ext" />
            </div>
          </div>
        </label>
      </div>

      <SuspenseComponent
        hasData
        auth={auth}
        component={renderData}
        skeleton={renderSkeleton}
        // Note: while EMPTY_OBJECT will not make SuspenseComponent re-render, component will since the function will be regenerated when this component changes
        data={loading ? undefined : EMPTY_OBJECT}
      />
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  getGroups: PropTypes.func.isRequired,
  getFormGroups: PropTypes.func.isRequired,
  createFormGroup: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  formSubmissionFormId: PropTypes.number.isRequired,
  createFormSubmissionFormGroup: PropTypes.func.isRequired,
  destroyFormSubmissionFormGroup: PropTypes.func.isRequired
};

export default connect(null, {
  getGroups,
  getFormGroups,
  createFormGroup,
  createFormSubmissionFormGroup,
  destroyFormSubmissionFormGroup
})(Component);
