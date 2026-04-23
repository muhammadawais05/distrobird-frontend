import pluralize from "pluralize";
import PropTypes from "prop-types";

import { useTypersStateContext } from "../../../../../../components/contexts/typers";

const TypingDisplay = ({ contactEventId }) => {
  const typers = useTypersStateContext(contactEventId);

  if (!typers) return null;

  const list = Object.values(typers);

  return (
    <div className="conversation-typing-indicator">
      <div className="typing-indicator">
        <span />
        <span />
        <span />
      </div>

      <p>
        {list.join(", ")} {pluralize("is", list.length)} replying
      </p>
    </div>
  );
};

TypingDisplay.propTypes = {
  contactEventId: PropTypes.string.isRequired
};

export default TypingDisplay;
