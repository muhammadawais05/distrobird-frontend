import PropTypes from "prop-types";
import { useMemo } from "react";

import Reaction from "./reaction";
import EmojiIcon from "./emojiIcon";

const Component = ({ members, memberId, reacting, reactions, reactionIds, onAddReaction }) => {
  const reactionsObj = useMemo(() => {
    return reactionIds.reduce((obj, id) => {
      const reaction = reactions[id];
      if (!obj[reaction.attributes.emoji_id]) obj[reaction.attributes.emoji_id] = [];

      obj[reaction.attributes.emoji_id].push(reaction);
      return obj;
    }, {});
  }, [reactionIds, reactions]);

  return (
    <div className="comment-reactions-wrapper">
      {Object.values(reactionsObj).map((reactionGroup) => (
        <Reaction
          members={members}
          onAddReaction={onAddReaction}
          reactionGroup={reactionGroup}
          memberId={parseInt(memberId, 10)}
          key={reactionGroup[0].attributes.emoji_id}
          emojiId={reactionGroup[0].attributes.emoji_id}
        />
      ))}
      <EmojiIcon
        addEmoji={onAddReaction}
        disabled={reacting !== undefined}
        imageClass="comment-reaction-emoji add"
        dropdownClass="dropdown is-up comment-reaction"
        boxClass="dropdown-menu reaction-emoji is-opened"
      />
    </div>
  );
};

Component.defaultProps = {
  reacting: undefined
};

Component.propTypes = {
  reacting: PropTypes.string,
  memberId: PropTypes.string.isRequired,
  onAddReaction: PropTypes.func.isRequired,
  members: PropTypes.instanceOf(Object).isRequired,
  reactions: PropTypes.instanceOf(Object).isRequired,
  reactionIds: PropTypes.instanceOf(Array).isRequired
};

export default Component;
