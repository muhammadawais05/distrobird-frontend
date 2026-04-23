import PropTypes from "prop-types";

import CheckboxInput from "../../../../../components/inputs/checkbox";

const stopPropagation = (e) => e.stopPropagation();

const Checkbox = ({ _index, selectAll, conversation, checkedItems, onCheckBoxChange }) => {
  return (
    <div>
      <CheckboxInput
        _index={_index}
        name={conversation.id}
        onClick={stopPropagation}
        onChange={onCheckBoxChange}
        className="conversation-checkbox"
        checked={checkedItems.get(conversation.id) || selectAll}
      />
    </div>
  );
};

Checkbox.propTypes = {
  _index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  conversation: PropTypes.instanceOf(Object).isRequired
};

export default Checkbox;
