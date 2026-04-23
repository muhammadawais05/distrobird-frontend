import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useCallback } from "react";
import { Form, Field } from "react-final-form";

import getPath from "../../../../config/url";
import { NGP_VAN_TYPES } from "../../../../config/ngpVan";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import { stringifyUrlAndParams } from "../../../../lib/object";
import { getGroups, createGroup } from "../../../../actions/groups";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import AsyncCreatableSelectInput from "../../../../components/inputs/selectInput/asyncSelectCreatable";

const TypeAndGroupInfo = ({ auth, online, nextStep, getGroups, createGroup, dataToSubmit, onCloseModal }) => {
  const onSubmit = (values) => {
    dataToSubmit.data = {
      group_name: values.group.label,
      van_type: values.ngp_van_type.value
    };
    nextStep();
  };

  const validate = (values) => {
    const errors = {};
    if (!values.group) {
      errors.group = "Required";
    }

    if (!values.ngp_van_type) {
      errors.ngp_van_type = "Required";
    }
    return errors;
  };

  const groupSearch = (inputValue, callback) => {
    if (!online) return undefined;

    const path = getPath("groupsPath", {
      organization_id: auth.organization.id
    }).as;

    const url = stringifyUrlAndParams(path, {
      name: inputValue,
      type: "for_like_name"
    });

    return getGroups(url).then((response) => {
      let options = [];
      if (response.group) {
        options = Object.values(response.group).map((data) => ({
          value: data.id,
          label: data.attributes.name
        }));
      }
      callback(options);
    });
  };
  const debouncedGroupSearch = useCallback(debounce(groupSearch, 300), [groupSearch]);

  const handleGroupChange = (newValue, actionMeta, change) => {
    if (actionMeta.action === "select-option" || actionMeta.action === "remove-value") {
      change("group", newValue);
    } else if (actionMeta.action === "create-option") {
      if (!online) return;

      createGroup({ name: newValue.label }).then((response) => {
        const obj = Object.values(response.group)[0];
        change("group", {
          value: obj.id,
          label: obj.attributes.name
        });
      });
    } else if (actionMeta.action === "clear") {
      change("group", null);
    }
  };
  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Import NGP List</div>
            <div className="close-button" onClick={onCloseModal}></div>
          </header>
          <div className="progress-nav-wrapper">
            <div className="progress-nav current">
              <div className="progress-nav-status">1</div>
              <div className="progress-nav-name">Select Category</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">2</div>
              <div className="progress-nav-name">Map Attributes</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">3</div>
              <div className="progress-nav-name">Import List</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">4</div>
              <div className="progress-nav-name">Enrich data</div>
            </div>
            <div className="progress-nav">
              <div className="progress-nav-status">5</div>
              <div className="progress-nav-name">Validate & import</div>
            </div>
          </div>
          <div className="relay-modal-body form-body no-scroll">
            <div className="input-group">
              <label className="input-label" htmlFor="ngp_van_types">
                <div className="label-text">Select An NGP Van Type</div>
              </label>
              <Field
                name="ngp_van_type"
                options={NGP_VAN_TYPES}
                component={SelectInput}
                className="select-option"
                defaultValue={NGP_VAN_TYPES[1]}
              />
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="group">
                <div className="label-text">Select Group Name</div>
              </label>
              <Field
                searchable
                name="group"
                className="select-option"
                loadOptions={debouncedGroupSearch}
                component={AsyncCreatableSelectInput}
                onChange={(value, actionMeta) => handleGroupChange(value, actionMeta, change)}
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" className="button is-link" disabled={hasValidationErrors || submitting}>
              Continue
            </button>
          </footer>
        </form>
      )}
    />
  );
};

TypeAndGroupInfo.propTypes = {
  auth: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  getGroups: PropTypes.func.isRequired,
  createGroup: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getGroups, createGroup })(TypeAndGroupInfo);
