import PropTypes from "prop-types";
import { Field, Form, FormSpy } from "react-final-form";
import { useMemo, useState, useCallback, useRef } from "react";

import { doNothing } from "../../../lib/object";
import { FORM_WITH_VALUES } from "../../../config/form";
import SequenceSearch from "../../../containers/sequences/sequenceSearch";

const emptyObject = {};
const params = { type: "for_like_campaigns" };

const SelectCampaign = ({ auth, online, onChange, value, ruleData }) => {
  const sequenceItemValues = useRef([]);

  const isCompleted = useMemo(() => {
    if (ruleData.rule) return Object.values(ruleData.rule)[0].attributes.is_completed;

    return false;
  }, [ruleData.rule]);

  const [initialValues] = useState(() => {
    const obj = { sequence_items: [] };
    if (value?.sequence_item_ids?.length) {
      value.sequence_item_ids.forEach((sequenceItemId) => {
        const sequenceItem = ruleData.sequence_item?.[parseInt(sequenceItemId, 10)];
        if (sequenceItem) {
          const sequence = ruleData.sequence?.[parseInt(sequenceItem.attributes.sequence_id, 10)];
          if (sequence) {
            obj.sequence_items.push({
              value: sequenceItem.id,
              sequence_id: sequence.id,
              label: `${sequence.attributes.name} - ${sequenceItem.attributes.campaign_order}`
            });
          }
        }
      });
    }
    return obj;
  });

  const onFormChange = useCallback(
    ({ values: { sequence_items }, hasValidationErrors }) => {
      const data = {};
      if (sequence_items?.length) {
        sequenceItemValues.current = sequence_items;
        data.sequence_item_ids = sequence_items.map((item) => item.value);
      }
      onChange(data, !hasValidationErrors);
    },
    [onChange]
  );

  const parseResults = useCallback((res) => {
    const options = [];
    if (res.sequence && res.sequence_item) {
      const existingSequenceIds = sequenceItemValues.current.reduce((obj, item) => {
        obj[parseInt(item.sequence_id, 10)] = true;
        return obj;
      }, {});
      Object.values(res.sequence).forEach((sequence) => {
        if (!existingSequenceIds[sequence.id]) {
          sequence.attributes.sequence_item_ids.forEach((sequenceItemId) => {
            const sequenceItem = res.sequence_item[sequenceItemId];
            options.push({
              value: sequenceItemId,
              sequence_id: sequence.id,
              label: `${sequence.attributes.name} - ${sequenceItem.attributes.campaign_order}`
            });
          });
        }
      });
    }
    return options;
  }, []);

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
              name="sequence_items"
              disabled={isCompleted}
              component={SequenceSearch}
              parseResults={parseResults}
              validate={(selected) => (selected?.length ? undefined : "Required")}
            />
            <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />
          </form>
        );
      }}
    />
  );
};

SelectCampaign.defaultProps = {
  value: undefined
};

SelectCampaign.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  ruleData: PropTypes.instanceOf(Object).isRequired
};

export default SelectCampaign;
