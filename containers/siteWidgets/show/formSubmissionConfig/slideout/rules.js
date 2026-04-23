import { useRef } from "react";

import TableDropdown from "./tableDropdown";
import { doNothing } from "../../../../../lib/object";
import CheckboxSlider from "../../../../../components/inputs/checkboxSlider";

const FormSubmissionRules = () => {
  const selectedRuleId = useRef(null);

  const setRuleId = (configId) => {
    selectedRuleId.current = configId;
  };

  return (
    <div className="input-group">
      <label className="input-label">Rules</label>
      <div className="rule-block sm">
        <div className="rule-block-head ">
          <p className="rule-details">
            <span className="rule-name">Switch Segments</span> • July 10, 2019
          </p>
          <p className="rule-trigger-stat">Triggered: 23 times</p>
        </div>
        <div className="rule-block-footer">
          <div className="level">
            <div className="level-left rule-snippet-wrapper">
              <div className="level-item">
                <div className="toggle-block">
                  <CheckboxSlider checked disabled={false} className="check" onChange={doNothing} />
                </div>
              </div>
              <div className="level-item rule-snippet">
                When <b>ticket created</b> then if <b>Company size is 10-50</b> then <b>Add to Group</b>
              </div>
              <div className="level-right">
                <TableDropdown id="1" setRuleId={setRuleId} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="button is-outlined">
        Add rule
      </button>
    </div>
  );
};

export default FormSubmissionRules;
