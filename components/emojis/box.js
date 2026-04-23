import PropTypes from "prop-types";

import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";

const EmojiBox = ({ onSelect }) => (
  <Picker data={data} theme="light" previewEmoji="point_up" onEmojiSelect={onSelect} />
);

EmojiBox.propTypes = {
  onSelect: PropTypes.func.isRequired
};

export default EmojiBox;
