import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useCallback, useState } from "react";

import MemberCan from "../common/can/member";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { getPolymorphicType } from "../../lib/object";
import updatePrompt from "../../actions/prompt/updatePrompt";
import updateNumbers from "../../actions/numbers/updateNumbers";
import AssignablesSearch from "../assignable/assignablesSearch";
import { ASSIGN_OR_UNASSIGN_NUMBERABLES } from "../../config/ability/constants";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];

const AssignableEditModal = ({
  auth,
  online,
  numbers,
  onCloseModal,
  resourceType,
  updatePrompt,
  updateNumbers,
  getCheckedIds,
  resetCheckboxes,
  updateNumbersState,
  removeNumbersFromGroup,
  ...rest // teams, members
}) => {
  const [error, setError] = useState(null);
  const [numberIds] = useState(() => getCheckedIds());

  const [initialValues] = useState(() => {
    const values = {};
    if (numberIds.length === 1 || resourceType === "number_group") {
      const number = numbers[numberIds[0]];
      const assignableType = getPolymorphicType(number.attributes.assignable_type);

      const { [assignableType]: assignable } = rest;
      if (assignable[number.attributes.assignable_id]) {
        values.assignable = {
          value: `${number.attributes.assignable_type}-${number.attributes.assignable_id}`,
          label: assignable[number.attributes.assignable_id].attributes.name
        };
      }
    }
    return values;
  });

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const onSubmit = useCallback(
    (values) => {
      if (!online || !numberIds.length) return undefined;

      const data = { ids: numberIds, type: "for_change_assignable" };
      if (values.assignable) {
        const [type, id] = values.assignable.value.split("-", 2);
        data.assignable_id = id;
        data.assignable_type = type;
      }

      return updateNumbers(data).then((response) => {
        if (resourceType === "number_group") {
          removeNumbersFromGroup(data.ids);
        } else {
          updateNumbersState(response);
        }
        closePrompt();
        onCloseModal();
        resetCheckboxes();
      });
    },
    [
      online,
      numberIds,
      closePrompt,
      onCloseModal,
      resourceType,
      updateNumbers,
      resetCheckboxes,
      updateNumbersState,
      removeNumbersFromGroup
    ]
  );

  const handleReAssignNumberModal = useCallback(
    (values) => {
      updatePrompt({
        open: true,
        declineText: "Back",
        confirmText: "Continue",
        headerText: "Reassign Number",
        callback: () => onSubmit(values),
        disableWith: online ? undefined : "Continue",
        message: "All the numbers you are reassigning will also be reassigned along with its sms and calls."
      });
    },
    [onSubmit, online, updatePrompt]
  );

  return (
    <Form
      initialValues={initialValues}
      subscription={FORM_SUBSCRIPTION}
      onSubmit={handleReAssignNumberModal}
      render={({ handleSubmit, submitting }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Assign to team or member</div>
            <div className="close-button" onClick={onCloseModal} />
          </header>
          <div className="relay-modal-body form-body no-scroll">
            {error && <p className="error-toast">{error.detail}</p>}
            <MemberCan auth={auth} actions={ASSIGN_ACTIONS}>
              {(allowed) =>
                allowed && (
                  <div className="input-group">
                    <div className="input-sub-group">
                      <label className="input-label" htmlFor="number-group-select">
                        <div className="label-text">Select team or member</div>
                      </label>
                      <Field
                        usePortal
                        clearable
                        searchable
                        auth={auth}
                        online={online}
                        name="assignable"
                        className="select-option"
                        component={AssignablesSearch}
                        placeholder="Enter a team or team member"
                      />
                    </div>
                  </div>
                )
              }
            </MemberCan>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" disabled={submitting} onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="button is-link">
              Assign
            </button>
          </footer>
        </form>
      )}
    />
  );
};

AssignableEditModal.defaultProps = {
  teams: undefined,
  members: undefined
};

AssignableEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  teams: PropTypes.instanceOf(Object),
  members: PropTypes.instanceOf(Object),
  updatePrompt: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  updateNumbers: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateNumbersState: PropTypes.func.isRequired,
  numbers: PropTypes.instanceOf(Object).isRequired,
  removeNumbersFromGroup: PropTypes.func.isRequired
};

export default connect(null, { updatePrompt, updateNumbers })(AssignableEditModal);
