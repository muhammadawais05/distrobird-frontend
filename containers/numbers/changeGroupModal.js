import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Form, Field } from "react-final-form";
import { useState, useCallback } from "react";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { stringifyUrlAndParams } from "../../lib/object";
import updateNumbers from "../../actions/numbers/updateNumbers";
import getNumberGroups from "../../actions/numberGroups/getNumberGroups";
import createNumberGroup from "../../actions/numberGroups/createNumberGroup";
import AsyncCreateableSelectInput from "../../components/inputs/selectInput/asyncSelectCreatable";

const ChangeGroupModal = ({
  auth,
  online,
  numbers,
  numberGroups,
  resourceType,
  onCloseModal,
  getCheckedIds,
  updateNumbers,
  resetCheckboxes,
  getNumberGroups,
  createNumberGroup,
  updateNumbersState,
  removeNumbersFromGroup
}) => {
  const [error, setError] = useState(null);
  const [numberIds] = useState(() => getCheckedIds());

  const [initialValues] = useState(() => {
    const values = {};
    if (resourceType === "number_group" || (numberIds.length === 1 && numberGroups)) {
      const number = numbers[numberIds[0]];
      if (numberGroups[number.attributes.number_group_id]) {
        values.number_group_id = {
          value: number.attributes.number_group_id,
          label: numberGroups[number.attributes.number_group_id].attributes.name
        };
      }
    }
    return values;
  });

  const handleNumberGroupChange = useCallback(
    (newValue, actionMeta, change) => {
      if (actionMeta.action === "select-option" || actionMeta.action === "remove-value") {
        change("number_group_id", newValue);
      } else if (actionMeta.action === "create-option") {
        if (!online) return;

        createNumberGroup({
          name: newValue.label,
          type: "for_no_associations"
        }).then((response) => {
          const obj = Object.values(response.number_group)[0];
          change("number_group_id", {
            label: obj.attributes.name,
            value: obj.id
          });
        });
      } else if (actionMeta.action === "clear") {
        change("number_group_id", null);
      }
    },
    [createNumberGroup, online]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online || !numberIds.length) return undefined;

      const data = {
        ids: numberIds,
        type: "for_change_group",
        number_group_id: values.number_group_id.value
      };
      return updateNumbers(data).then((response) => {
        if (resourceType === "number_group") {
          if (
            numbers[numberIds[0]].attributes.number_group_id !==
            Object.values(response.number)[0].attributes.number_group_id
          )
            removeNumbersFromGroup(data.ids);
        } else {
          updateNumbersState(response);
        }
        onCloseModal();
        resetCheckboxes();
      });
    },
    [
      online,
      numbers,
      numberIds,
      onCloseModal,
      resourceType,
      updateNumbers,
      resetCheckboxes,
      updateNumbersState,
      removeNumbersFromGroup
    ]
  );

  const numberGroupsSearch = useCallback(
    (inputValue, callback) => {
      if (!online) return;

      const path = getPath("numberGroupsPath", {
        organization_id: auth.organization.id
      }).route;

      const url = stringifyUrlAndParams(path, {
        type: "for_like_name",
        name: inputValue
      });

      getNumberGroups(url).then((response) => {
        let options = [];
        if (response.number_group) {
          options = Object.values(response.number_group).map((data) => ({
            value: data.id,
            label: data.attributes.name
          }));
        }
        callback(options);
      });
    },
    [auth.organization?.id, getNumberGroups, online]
  );

  const debouncedNameSearch = useCallback(
    debounce((value, callback) => numberGroupsSearch(value, callback), 300),
    [numberGroupsSearch]
  );

  return (
    <Form
      onSubmit={onSubmit}
      initialValues={initialValues}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, form: { change } }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Change number group</div>
            <div className="close-button" onClick={onCloseModal} />
          </header>
          <div className="unlink-template-notification">
            <div className="unlink-msg-wrapper">
              <p>Changing the number group automatically reassigns the numbers to the new group's owner</p>
            </div>
          </div>
          <div className="relay-modal-body form-body no-scroll">
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-group">
              <div className="input-sub-group top-sp-sm">
                <label className="input-label" htmlFor="work-email">
                  <div className="label-text">Change number group</div>
                </label>
                <Field
                  searchable
                  name="number_group_id"
                  id="number-group-select"
                  className="select-option"
                  placeholder="Select number group"
                  loadOptions={debouncedNameSearch}
                  component={AsyncCreateableSelectInput}
                  onChange={(value, actionMeta) => handleNumberGroupChange(value, actionMeta, change)}
                />
              </div>
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" disabled={submitting} onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="button is-link">
              Update
            </button>
          </footer>
        </form>
      )}
    />
  );
};

ChangeGroupModal.defaultProps = {
  numberGroups: undefined
};

ChangeGroupModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  updateNumbers: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  getNumberGroups: PropTypes.func.isRequired,
  numberGroups: PropTypes.instanceOf(Object),
  resetCheckboxes: PropTypes.func.isRequired,
  createNumberGroup: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateNumbersState: PropTypes.func.isRequired,
  numbers: PropTypes.instanceOf(Object).isRequired,
  removeNumbersFromGroup: PropTypes.func.isRequired
};

export default connect(null, {
  updateNumbers,
  getNumberGroups,
  createNumberGroup
})(ChangeGroupModal);
