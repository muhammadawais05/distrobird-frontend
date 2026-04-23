import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Form, Field } from "react-final-form";

import DistroModal from "../../components/modal";
import { FORM_SUBSCRIPTION } from "../../config/form";
import PeopleSearch from "../../containers/people/peopleSearch";
import { isPresent, dispatchOtherReplay } from "../../lib/object";
import createGroupPeople from "../../actions/groupPeople/createGroupPeople";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const GroupPeopleCreateModal = ({
  auth,
  online,
  groupId,
  createGroupPeople,
  updatePeopleState,
  disableClickHandler
}) => {
  const [open, setOpen] = useState(false);

  const onOpenModal = () => {
    disableClickHandler(true);
    setOpen(true);
  };
  const onCloseModal = () => {
    disableClickHandler(false);
    setOpen(false);
  };

  const onSubmit = (values) => {
    if (!online) return undefined;

    const data = { people_ids: [], group_ids: [groupId] };

    values.people_ids.forEach((channel) => {
      data.people_ids.push(channel.person_id);
    });

    dispatchOtherReplay(onSubmit, values);

    return createGroupPeople(data).then((response) => {
      if (response) {
        updatePeopleState(response);
        onCloseModal();
      }
    });
  };

  const validate = (values) => {
    const errors = {};

    if (!isPresent(values.people_ids)) {
      errors.people_ids = "Select a person";
    }

    return errors;
  };

  return (
    <>
      <a onClick={onOpenModal} className="dropdown-item">
        Add People
      </a>
      <DistroModal open={open} closeModal={onCloseModal} modalClass="create-group-modal relay-modal">
        <Form
          onSubmit={onSubmit}
          validate={validate}
          subscription={FORM_SUBSCRIPTION}
          render={({ handleSubmit, submitting, hasValidationErrors }) => (
            <form onSubmit={handleSubmit}>
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Add People to Group</div>
                <div className="close-button" onClick={onCloseModal}></div>
              </header>
              <div className="relay-modal-body form-body no-scroll">
                <div className="input-group">
                  <label className="input-label" htmlFor="team-member-select">
                    <div className="label-text">Select People</div>
                  </label>
                  <Field
                    multi
                    usePortal
                    clearable
                    searchable
                    auth={auth}
                    cacheOptions
                    online={online}
                    name="people_ids"
                    component={PeopleSearch}
                    className="select-option"
                    params={PEOPLE_SEARCH_PARAMS}
                    placeholder="Search by name, email or phone Number"
                  />
                </div>
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="button is-link"
                  disabled={hasValidationErrors || submitting || !online}
                >
                  Add
                </button>
              </footer>
            </form>
          )}
        />
      </DistroModal>
    </>
  );
};

GroupPeopleCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  groupId: PropTypes.string.isRequired,
  createGroupPeople: PropTypes.func.isRequired,
  updatePeopleState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  disableClickHandler: PropTypes.func.isRequired
};

export default connect(null, {
  createGroupPeople
})(GroupPeopleCreateModal);
