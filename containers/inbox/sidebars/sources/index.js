import { useMemo } from "react";
import PropTypes from "prop-types";

import Source from "./source";
import LineSkeleton from "../../../../components/skeletons/inbox/sidebar";

const Sources = ({
  auth,
  online,
  sources,
  category,
  resource,
  getNumbers,
  loadingEmails,
  selectedInbox,
  loadingNumbers,
  getEmailInboxes,
  canLoadMoreNumbers,
  canLoadMoreEmailInboxes
}) => {
  const numbers = useMemo(() => Object.values(sources?.number || {}), [sources?.number]);

  const emailInboxes = useMemo(() => Object.values(sources?.email_inbox || {}), [sources?.email_inbox]);

  const onLoadMoreClick = () => {
    getNumbers();
    getEmailInboxes();
  };

  const getLoadingText = () => {
    const count =
      resource.attributes.numbers_count +
      resource.attributes.email_inboxes_count -
      (numbers.length + emailInboxes.length);

    return count > 0 ? (
      <a className="sidebar-menu-more" onClick={onLoadMoreClick}>
        +{count} More
      </a>
    ) : undefined;
  };

  return (
    <>
      {emailInboxes.map((emailInbox) => (
        <Source
          count={11} //{email_inbox.attributes.sss}
          auth={auth}
          online={online}
          key={emailInbox.id}
          category={category}
          source="email_inbox"
          categoryId={resource.id}
          selectedInbox={selectedInbox}
          type="for_source_conversations"
          name={emailInbox.attributes.source}
          sourceId={emailInbox.attributes.source_id}
        />
      ))}

      {numbers.map((number) => (
        <Source
          count={11} //{number.attributes.sss}
          auth={auth}
          key={number.id}
          online={online}
          source="number"
          category={category}
          categoryId={resource.id}
          selectedInbox={selectedInbox}
          type="for_source_conversations"
          sourceId={number.attributes.source_id}
          name={number.attributes.friendly_name || number.attributes.number}
        />
      ))}
      {loadingEmails || loadingNumbers ? (
        <LineSkeleton rows={1} width={130} height={14} />
      ) : (
        (canLoadMoreNumbers || canLoadMoreEmailInboxes) &&
        (!!numbers.length || !!emailInboxes.length) &&
        getLoadingText()
      )}
    </>
  );
};

Sources.defaultProps = {
  sources: undefined,
  selectedInbox: undefined
};

Sources.propTypes = {
  online: PropTypes.bool.isRequired,
  getNumbers: PropTypes.func.isRequired,
  category: PropTypes.string.isRequired,
  sources: PropTypes.instanceOf(Object),
  loadingEmails: PropTypes.bool.isRequired,
  loadingNumbers: PropTypes.bool.isRequired,
  getEmailInboxes: PropTypes.func.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  canLoadMoreNumbers: PropTypes.bool.isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  canLoadMoreEmailInboxes: PropTypes.bool.isRequired
};

export default Sources;
