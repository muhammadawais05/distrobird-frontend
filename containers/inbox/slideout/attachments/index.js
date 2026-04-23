import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback, Fragment } from "react";

import getPath from "../../../../config/url";
import SmsAttachments from "./smsAttachments";
import Image from "../../../../components/image";
import EmailAttachments from "./emailAttachments";
import LoadMore from "../../../../components/loadMore";
import { sortByEventAtDesc } from "../../../../lib/sorts";
import { getModelName } from "../../../../config/modelMap";
import emptyBoxIllustrationImage from "../../../../public/images/empty-box-illustration.png";
import AttachmentsSkeleton from "../../../../components/skeletons/inbox/attachments";
import getContactEventAttachments from "../../../../actions/contactEvents/getContactEventAttachments";

const renderLoadMore = (_, loading) => (
  <div className="user-info-block is-marginless">
    <a className="user-info-head is-black is-marginless for-load-more">
      <b>{loading ? "Loading..." : "Load more"}</b>
    </a>
  </div>
);

const renderEmptyState = () => (
  <section className="attachment-block">
    <section className="illustration-wrapper empty-state small">
      <Image src={emptyBoxIllustrationImage} alt="" />
      <h3 className="empty-state-header">No attachments to show here</h3>
    </section>
  </section>
);

const Attachments = ({ auth, online, conversationId, getContactEventAttachments }) => {
  const renderSkeleton = useCallback(() => <AttachmentsSkeleton />, []);

  const params = useMemo(() => ({ conversation_id: conversationId }), [conversationId]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("contactEventAttachmentsPath", { organization_id: auth.organization.id }).as;
  }, [auth.organization?.id]);

  const renderRow = useCallback((contacteventId, data) => {
    const contactEvent = data.contact_event[contacteventId];

    const modelName = getModelName(contactEvent.attributes.eventable_type);
    const model = data[modelName][contactEvent.attributes.eventable_id];

    if (modelName === "email") return <EmailAttachments email={model} key={contacteventId} />;
    if (modelName === "sms") return <SmsAttachments sms={model} key={contacteventId} />;

    return <Fragment key={contacteventId} />;
  }, []);

  const getResourceIds = useCallback((data) => {
    return Object.values(data.contact_event || {})
      .sort(sortByEventAtDesc)
      .map((v) => v.id);
  }, []);

  return (
    <LoadMore
      auth={auth}
      online={online}
      params={params}
      baseUrl={baseUrl}
      renderRow={renderRow}
      resourceName="contact_event"
      getResourceIds={getResourceIds}
      renderSkeleton={renderSkeleton}
      renderLoadMore={renderLoadMore}
      renderEmptyState={renderEmptyState}
      resourceLoader={getContactEventAttachments}
    />
  );
};

Attachments.propTypes = {
  online: PropTypes.bool.isRequired,
  conversationId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getContactEventAttachments: PropTypes.func.isRequired
};

export default connect(null, { getContactEventAttachments })(Attachments);
