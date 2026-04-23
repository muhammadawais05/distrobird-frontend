import PropTypes from "prop-types";
import { Field, Form, FormSpy } from "react-final-form";
import { useMemo, useState, useCallback } from "react";

import { doNothing } from "../../../lib/object";
import { FORM_WITH_VALUES } from "../../../config/form";
import SequenceSearch from "../../../containers/sequences/sequenceSearch";

const emptyObject = {};
const params = { type: "for_like_name" };

const SelectSequence = ({ auth, online, onChange, value, ruleData }) => {
  const isCompleted = useMemo(() => {
    if (ruleData.rule) return Object.values(ruleData.rule)[0].attributes.is_completed;

    return false;
  }, [ruleData.rule]);

  const [initialValues] = useState(() => {
    const obj = { sequences: [] };
    value?.sequence_ids?.forEach((seqId) => {
      const sequence = ruleData.sequence?.[parseInt(seqId, 10)];
      if (sequence) {
        obj.sequences.push({
          value: sequence.id,
          label: sequence.attributes.name
        });
      }
    });
    return obj;
  });

  const onFormChange = useCallback(
    ({ values: { sequences }, hasValidationErrors }) => {
      const data = {};
      if (sequences?.length) {
        data.sequence_ids = sequences.map((seq) => seq.value);
      }
      onChange(data, !hasValidationErrors);
    },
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
              multi
              clearable
              searchable
              auth={auth}
              online={online}
              params={params}
              name="sequences"
              disabled={isCompleted}
              component={SequenceSearch}
              validate={(selected) => (selected?.length ? undefined : "Required")}
            />
            <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />
          </form>
        );
      }}
    />
  );
};

SelectSequence.defaultProps = {
  value: undefined
};

SelectSequence.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  ruleData: PropTypes.instanceOf(Object).isRequired
};

export default SelectSequence;
