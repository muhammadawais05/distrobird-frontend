import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field, FormSpy } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import Sortable from "../../components/sortable";
import { updateMember } from "../../actions/members";
import Checkbox from "../../components/inputs/checkbox";
import { FORM_SUBSCRIPTION, FORM_VALUES_ONLY } from "../../config/form";

const PeopleAttributes = ({
  auth,
  close,
  online,
  updateMember,
  initialVariables,
  setAttrsToDisplay,
  setInitialVariables
}) => {
  const finalForm = useRef();
  const initialValues = useRef();
  const [newVariables, setNewVariables] = useState([...initialVariables]);

  if (initialValues.current === undefined) {
    initialValues.current = newVariables.reduce((acc, value) => {
      acc[value.attr] = value.selected;
      return acc;
    }, {});
  }

  const onFormChange = useCallback(
    ({ values }) => {
      setNewVariables(
        newVariables.map((val) => ({
          attr: val.attr,
          selected: values[val.attr]
        }))
      );
    },
    [newVariables]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return;

      const data = [];

      newVariables.forEach((value) => {
        if (values[value.attr]) data.push(value.attr);
      });

      updateMember(auth.member.id, {
        type: "for_people_settings",
        settings: { people_attributes: data }
      }).then((response) => {
        setInitialVariables(newVariables);
        setAttrsToDisplay(response.data.data.attributes.settings.people_attributes);
        close();
      });
    },
    [auth.member?.id, close, newVariables, online, setAttrsToDisplay, setInitialVariables, updateMember]
  );

  const renderVariable = useCallback(
    (variable) => (
      <div className="dropdown-item">
        <div key={variable.attr} style={{ padding: "3px" }} className="checkbox-wrapper">
          <Field name={variable.attr} component={Checkbox} />
          <label
            className="checkbox-label"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const { values } = finalForm.current.getState();
              finalForm.current.change(variable.attr, !values[variable.attr]);
            }}
          >
            {variable.attr}
          </label>
        </div>
      </div>
    ),
    []
  );

  return (
    <Form
      onSubmit={onSubmit}
      keepDirtyOnReinitialize // Use when using initial values
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, handleSubmit, submitting }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <div className="dropdown-content">
              <div className="dropdown-menu-body">
                <Sortable
                  uniqueKey="attr"
                  items={newVariables}
                  setItems={setNewVariables}
                  renderItem={renderVariable}
                />
              </div>
              <div className="dropdown-item tail">
                <button
                  type="submit"
                  disabled={submitting || !online}
                  className={`button is-dark is-rounded${submitting ? " is-loading-custom" : ""}`}
                >
                  Update Table
                </button>
              </div>
            </div>

            <FormSpy onChange={onFormChange} subscription={FORM_VALUES_ONLY} />
          </form>
        );
      }}
    />
  );
};

PeopleAttributes.propTypes = {
  close: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  updateMember: PropTypes.func.isRequired,
  setAttrsToDisplay: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setInitialVariables: PropTypes.func.isRequired,
  initialVariables: PropTypes.instanceOf(Array).isRequired
};

export default connect(null, { updateMember })(PeopleAttributes);
