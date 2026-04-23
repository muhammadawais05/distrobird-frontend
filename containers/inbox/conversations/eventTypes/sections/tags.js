import PropTypes from "prop-types";

const DISPLAYED_TAGS = 2;

const Component = ({ tag, contactEvent }) => {
  const displayTags = () => {
    if (!contactEvent.attributes.first_two_tag_ids?.length) return null;

    const ary = contactEvent.attributes.first_two_tag_ids.map(tid => {
      const { id, attributes } = tag[tid];
      return (
        <div key={id} className="tag-block static">
          <div className="tag-text">
            {attributes.display_name || attributes.name}
          </div>
        </div>
      );
    });

    if (contactEvent.attributes.contact_event_tags_count > DISPLAYED_TAGS) {
      const key =
        contactEvent.attributes.contact_event_tags_count < DISPLAYED_TAGS + 10
          ? `${contactEvent.attributes.contact_event_tags_count -
              DISPLAYED_TAGS} more`
          : "9+ more";
      ary.push(
        <div key={key} className="tag-block static">
          <div className="tag-text">{key}</div>
        </div>
      );
    }

    return <div className="conversation-tag-wrapper">{ary}</div>;
  };

  return displayTags();
};

Component.defaultProps = {
  tag: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Component;
