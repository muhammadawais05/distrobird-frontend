import PropTypes from "prop-types";

import Image from "../../../../../../components/image";
import EmojiBox from "../../../../../../components/emojis/box";
import Dropdown from "../../../../../../components/dropdowns/dropdown";
import addReactionImage from "../../../../../../public/images/add-reaction.svg";

const Component = ({ addEmoji, disabled, boxClass, imageClass, dropdownClass }) => {
  return (
    <div className={dropdownClass}>
      <Dropdown
        Trigger={({ onClick }) => (
          <div className="dropdown-trigger" onClick={disabled ? undefined : onClick}>
            <Image className={imageClass} alt="add reaction icon" src={addReactionImage} />
          </div>
        )}
        Child={({ closeDropdown }) => (
          <EmojiBox
            onSelect={(e) => {
              addEmoji(e);
              closeDropdown();
            }}
          />
        )}
        contentWrapperClassName={boxClass}
      />
    </div>
  );
};

Component.propTypes = {
  addEmoji: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  boxClass: PropTypes.string.isRequired,
  imageClass: PropTypes.string.isRequired,
  dropdownClass: PropTypes.string.isRequired
};

export default Component;
