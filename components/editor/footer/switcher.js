import PropTypes from "prop-types";

import Dropdown from "../../dropdowns/dropdown";
import { removeHtmlTags } from "../../../lib/object";

const CreateModal = ({
  form,
  editorType,
  afterSwitch,
  editorTypes,
  setEditorType
}) => {
  const handleEditorTypeToggle = (item) => {
    const currentEditorType = editorType.value;
    if (currentEditorType === "sms" && item.value !== "sms") {
      form.change("body", form.getState().values.body);
    } else if (currentEditorType !== "sms" && item.value === "sms") {
      form.change("body", removeHtmlTags(form.getState().values.body));
    }
    setEditorType(item);
    afterSwitch?.(currentEditorType, item.value);
  };

  const getEditorTypes = (closeDropdown) =>
    Object.values(editorTypes).reduce((ary, item) => {
      if (item.value !== editorType.value)
        ary.push(
          <a
            key={item.value}
            className="dropdown-item"
            onClick={() => {
              handleEditorTypeToggle(item);
              closeDropdown();
            }}
          >
            {item.label}
          </a>
        );
      return ary;
    }, []);

  return (
    <div className="level-item">
      <div className="dropdown is-up">
        <Dropdown
          Child={({ closeDropdown }) => (
            <div className="dropdown-content">
              {getEditorTypes(closeDropdown)}
            </div>
          )}
          contentWrapperClassName="dropdown-menu input-options is-opened"
          Trigger={({ onClick }) => (
            <button
              type="button"
              onClick={onClick}
              aria-haspopup="true"
              aria-controls="dropdown-menu3"
              className="button is-outlined dropdown-trigger"
            >
              <span>{editorType.label}</span>
              <span className="icon is-small">
                <i aria-hidden="true" className="fas fa-angle-up" />
              </span>
            </button>
          )}
        />
      </div>
    </div>
  );
};

CreateModal.defaultProps = {
  afterSwitch: undefined
};

CreateModal.propTypes = {
  afterSwitch: PropTypes.func,
  setEditorType: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  editorType: PropTypes.instanceOf(Object).isRequired,
  editorTypes: PropTypes.instanceOf(Object).isRequired
};

export default CreateModal;
