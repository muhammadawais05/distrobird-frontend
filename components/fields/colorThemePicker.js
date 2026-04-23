import PropTypes from "prop-types";
import isString from "lodash/isString";
import { useState } from "react";
import { Field } from "react-final-form";

import ColorPicker, { colorTriggerClass } from "../colorPicker";
import TextInput from "../inputs/textInput";
import { required } from "../../lib/resourceUtil/auth";

const ColorThemePicker = ({ form, label, itemName, colorValue }) => {
  const [showColorPicker, setShowColorPicker] = useState(false);

  const onChange = color => form.change(itemName, color.hex);

  const onFocus = () => setShowColorPicker(true);

  const closeColorDropdown = event => {
    event.stopPropagation();
    const name = event.target.className;
    const hasTriggerClass = isString(name) && name.includes(colorTriggerClass); // isString to deal with SVG elements
    if (!hasTriggerClass && showColorPicker) setShowColorPicker(false);
  };

  return (
    <div className="single-line">
      <div className="single-line-child">
        <label className="input-label" htmlFor={`partner-${itemName}`}>
          <div className="label-text">{label}</div>
        </label>
        <div className="static-input-group">
          <div
            className={`static-content left ${colorTriggerClass}`}
            style={{ backgroundColor: colorValue }}
          />
          <Field
            readOnly
            type="text"
            name={itemName}
            onFocus={onFocus}
            validate={required}
            component={TextInput}
            defaultValue={colorValue}
            id={`partner-${itemName}`}
            className={`input-text static-left ${colorTriggerClass}`}
          />
        </div>
        {showColorPicker && (
          <ColorPicker
            onChange={onChange}
            onOutsideClick={closeColorDropdown}
          />
        )}
      </div>
    </div>
  );
};

ColorThemePicker.propTypes = {
  label: PropTypes.string.isRequired,
  colorValue: PropTypes.string.isRequired,
  itemName: PropTypes.string.isRequired,
  form: PropTypes.objectOf(PropTypes.any).isRequired
};

export default ColorThemePicker;
