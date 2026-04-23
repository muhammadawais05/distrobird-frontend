import PropTypes from "prop-types";
import { TwitterPicker } from "react-color";
import OutsideClickHandler from "react-outside-click-handler";

import { themeColors } from "../config/theme";

export const colorTriggerClass = "_color_dd_trigger_";

const ColorPicker = ({ onOutsideClick, onChange }) => (
  <OutsideClickHandler onOutsideClick={onOutsideClick}>
    <TwitterPicker onChangeComplete={onChange} colors={themeColors} />
  </OutsideClickHandler>
);

ColorPicker.propTypes = {
  onChange: PropTypes.func.isRequired,
  onOutsideClick: PropTypes.func.isRequired
};

export default ColorPicker;
