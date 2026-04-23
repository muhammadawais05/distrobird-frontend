import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";
import { Field, Form, FormSpy } from "react-final-form";

import Checkbox from "../../inputs/checkbox";
import { doNothing } from "../../../lib/object";
import { FORM_WITH_VALUES } from "../../../config/form";

const emptyObject = {};

const AddToDnc = ({ onChange, value, ruleData }) => {
  const isCompleted = useMemo(() => {
    if (ruleData.rule) return Object.values(ruleData.rule)[0].attributes.is_completed;

    return false;
  }, [ruleData.rule]);

  const [initialValues] = useState(() => {
    return {
      add_to_dnc: !!value?.add_to_dnc,
      add_to_block_list: !!value?.add_to_block_list
    };
  });

  const onFormChange = useCallback(
    ({ values: { add_to_dnc, add_to_block_list } }) => onChange({ add_to_dnc, add_to_block_list }, true),
    [onChange]
  );

  return (
    <Form
      onSubmit={doNothing}
      subscription={emptyObject}
      initialValues={initialValues}
      render={({ handleSubmit }) => {
        return (
          <form onSubmit={handleSubmit}>
            <Field
              name="add_to_dnc"
              label="Add to DNC"
              className="checkbox"
              component={Checkbox}
              disabled={isCompleted}
              labelclassname="checkbox-label"
            />
            <Field
              className="checkbox"
              component={Checkbox}
              disabled={isCompleted}
              name="add_to_block_list"
              label="Add to Block list"
              labelclassname="checkbox-label"
            />
            <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />
          </form>
        );
      }}
    />
  );
};

AddToDnc.defaultProps = {
  value: undefined
};

AddToDnc.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Object),
  ruleData: PropTypes.instanceOf(Object).isRequired
};

export default AddToDnc;
