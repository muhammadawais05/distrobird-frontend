import PropTypes from "prop-types";
import data from "@emoji-mart/data";
import { init, SearchIndex } from "emoji-mart";

init({ data });

const Component = ({ members, emojiId, memberId, reactionGroup, onAddReaction }) => {
  let count = 0;
  let memberReacted = false;
  const reactedMembersObj = {};
  const reactedMemberNames = [];

  const emojis = reactionGroup.map((reaction) => {
    count += reaction.attributes.reaction_members_count;
    reaction.attributes.member_ids.forEach((mid) => {
      if (!memberReacted) memberReacted = memberId === mid;
      if (!reactedMembersObj[mid] && members[mid]?.attributes?.name) {
        reactedMembersObj[mid] = true;
        reactedMemberNames.push(members[mid].attributes.name);
      }
    });
    return (
      <em-emoji
        size={14}
        id={emojiId}
        key={reaction.attributes.reaction}
        skin={reaction.attributes.skin || 1}
      ></em-emoji>
    );
  });

  const onClick = async () => {
    const searchResults = await SearchIndex.search(emojiId);
    const emoji = searchResults.find((item) => item.id === emojiId);
    if (emoji) onAddReaction(emoji);
  };

  return (
    <div onClick={onClick} className="comment-reaction" style={{ backgroundColor: memberReacted ? "lightblue" : "" }}>
      {emojis}
      {reactedMemberNames.join(",")} <p className="comment-reaction-count">{count}</p>
    </div>
  );
};

Component.propTypes = {
  emojiId: PropTypes.string.isRequired,
  memberId: PropTypes.number.isRequired,
  onAddReaction: PropTypes.func.isRequired,
  members: PropTypes.instanceOf(Object).isRequired,
  reactionGroup: PropTypes.instanceOf(Array).isRequired
};

export default Component;
