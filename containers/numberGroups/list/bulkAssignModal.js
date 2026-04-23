import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";
import { Form, Field } from "react-final-form";

import { FORM_SUBSCRIPTION } from "../../../config/form";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import AssignablesSearch from "../../assignable/assignablesSearch";
import updateNumberGroups from "../../../actions/numberGroups/updateNumberGroups";
import { parse422Errors, getPolymorphicType, dispatchOtherReplay } from "../../../lib/object";

const BulkAssignModal = ({
  auth,
  online,
  onClose,
  updatePrompt,
  numberGroups,
  getCheckedIds,
  updateNumberGroups,
  updateNumberGroupsState,
  ...rest
}) => {
  const [error, setError] = useState(null);
  const [numberGroupIds] = useState(() => getCheckedIds());

  const [initialValues] = useState(() => {
    const values = {};
    if (numberGroupIds.length === 1) {
      const selectedNumberGroup = numberGroups[numberGroupIds[0]];
      const assignableType = getPolymorphicType(selectedNumberGroup.attributes.assignable_type);
      const { [assignableType]: assignable } = rest;
      if (assignable[selectedNumberGroup.attributes.assignable_id.toString()]) {
        values.assignable = {
          label: assignable[selectedNumberGroup.attributes.assignable_id.toString()].attributes.name,
          value: `${selectedNumberGroup.attributes.assignable_type}-${selectedNumberGroup.attributes.assignable_id}`
        };
      }
    }
    return values;
  });

  const updateErrorState = (value) => setError(value);

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = { ids: numberGroupIds };
      if (values.assignable) {
        const [type, id] = values.assignable.value.split("-", 2);
        data.assignable_id = id;
        data.assignable_type = type;
      }

      return updateNumberGroups(data)
        .then((response) => {
          updateNumberGroupsState(response);
          closePrompt();
          onClose();
        })
        .catch((err) => parse422Errors(err, updateErrorState));
    },
    [closePrompt, numberGroupIds, onClose, online, updateNumberGroups, updateNumberGroupsState]
  );

  const handleReAssignNumberGroupModal = useCallback(
    (values) => {
      updatePrompt({
        open: true,
        declineText: "Back",
        confirmText: "Continue",
        callback: () => onSubmit(values),
        headerText: "Reassign Number Groups",
        disableWith: online ? undefined : "Continue",
        message: "Reassigning will update the group's numbers, sms and calls to the assigned team or member."
      });
    },
    [onSubmit, online, updatePrompt]
  );

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Reassign number group(s)</div>
        <div className="close-button" onClick={onClose} />
      </header>
      <Form
        initialValues={initialValues}
        subscription={FORM_SUBSCRIPTION}
        onSubmit={handleReAssignNumberGroupModal}
        render={({ handleSubmit, submitting }) => (
          <form onSubmit={handleSubmit}>
            <div className="relay-modal-body form-body no-scroll">
              {error && <p className="error-toast">{error.detail}</p>}
              <div className="input-group">
                <label className="input-label" htmlFor="number-group-select">
                  <div className="label-text">Select team or member</div>
                </label>
                <div className="input-sub-group">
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
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={onClose} disabled={submitting} className="button is-outlined">
                Cancel
              </button>
              <button type="submit" className="button is-link" disabled={submitting || !online}>
                Assign
              </button>
            </footer>
          </form>
        )}
      />
    </>
  );
};

BulkAssignModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  updateNumberGroups: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateNumberGroupsState: PropTypes.func.isRequired,
  numberGroups: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, updateNumberGroups })(BulkAssignModal);
