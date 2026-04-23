import pluralize from "pluralize";
import PropTypes from "prop-types";
import { Form, Field } from "react-final-form";

import GroupsSearch from "../groups/groupsSearch";
import { FORM_WITH_VALUES } from "../../config/form";

const GROUP_SEARCH_PARAMS = { type: "for_like_name" };

const AddToGroups = ({ auth, online, onSubmit, onCloseModal }) => {
  const validate = (values) => {
    const errors = {};

    if (!values.group_ids) {
      errors.group_ids = "Required";
    }

    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_WITH_VALUES}
      render={({ values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <section className="relay-modal-wrapper">
              <div className="create-group-modal relay-modal">
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Add People to Group</div>
                  <div className="close-button" onClick={onCloseModal}></div>
                </header>
                <div className="relay-modal-body form-body no-scroll">
                  <div className="input-group">
                    <label className="input-label">
                      <div className="label-text">Select groups</div>
                    </label>
                    <Field
                      multi
                      usePortal
                      creatable
                      clearable
                      searchable
                      auth={auth}
                      cacheOptions
                      online={online}
                      name="group_ids"
                      id="select-groups"
                      component={GroupsSearch}
                      className="select-option"
                      params={GROUP_SEARCH_PARAMS}
                      onChange={(value) => change("group_ids", value)}
                    />
                  </div>
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onCloseModal} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                    disabled={!online || hasValidationErrors || submitting}
                  >
                    Add to {pluralize("Group", values.group_ids?.length || 0)}
                  </button>
                </footer>
              </div>
            </section>
          </form>
        );
      }}
    />
  );
};

AddToGroups.propTypes = {
  online: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default AddToGroups;
