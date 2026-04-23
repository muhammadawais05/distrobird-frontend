import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

import Slideout from "./slideout";
import ActionsBar from "./actionsBar";
import ContactEventsList from "./contactEvents";
import ConversationsList from "./conversations";
import withCheckboxes from "../hocs/withCheckboxes";
import { getContact } from "../../lib/resourceUtil/inbox";
import TypersProvider from "../../components/contexts/typers";
import { sortByLastContactEventAtAsc, sortByLastContactEventAtDesc } from "../../lib/sorts";

const Body = ({
  auth,
  online,
  selectAll,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  removeCheckedIds,
  onOpenComposeModal,
  handleCheckBoxChange,
  // Conversations stuff
  person,
  siteVisitor,
  conversations,
  conversationsParams,
  selectedConversation,
  // Events stuff
  tabName,
  openSlideout // TODO should i move this out and put slideout in its own reducer? dont think it needs its own reducer
}) => {
  const contactable = selectedConversation ? getContact(selectedConversation, person, siteVisitor) : undefined;

  const conversationIds = useMemo(
    () =>
      Object.values(conversations)
        .sort(conversationsParams.order_by === "newest" ? sortByLastContactEventAtDesc : sortByLastContactEventAtAsc)
        .map((v) => v.id),
    [conversations, conversationsParams.order_by]
  );

  return (
    <>
      <section className="dashboard-body">
        <TypersProvider>
          <ConversationsList
            auth={auth}
            online={online}
            selectAll={selectAll}
            checkedItems={checkedItems}
            conversations={conversations}
            conversationIds={conversationIds}
            conversationsParams={conversationsParams}
            selectedConversation={selectedConversation}
            handleCheckBoxChange={handleCheckBoxChange}
          />
          <ContactEventsList
            auth={auth}
            online={online}
            contactable={contactable}
            openSlideout={openSlideout}
            onOpenComposeModal={onOpenComposeModal}
            selectedConversation={selectedConversation}
            conversationFilterBy={conversationsParams.filter_by}
          />
        </TypersProvider>
      </section>
      {openSlideout && (
        <section className="slideout inline-slideout profile-details opened">
          {/* TODO we need to ensure every person has conversation data to avoidl conversation check here
          https://github.com/WithRelay/alto_frontend/commit/e51a3437279ca19a4c188d47cebe7410104b6272
         */}
          <Slideout
            auth={auth}
            online={online}
            tabName={tabName}
            clearbit_data={[]}
            resource={contactable || {}} // todo reconsider how opening slideout from calls affects this since conversation data might not be ready . .. not really no more calls here
            selectedConversation={selectedConversation} // todo reconsider how opening slideout from calls affects this since conversation data might not be ready .. not really no more calls here
          />
        </section>
      )}
      <ActionsBar
        auth={auth}
        online={online}
        selectAll={selectAll}
        checkedItems={checkedItems}
        conversations={conversations}
        getCheckedIds={getCheckedIds}
        conversationIds={conversationIds}
        handleSelectAll={handleSelectAll}
        resetCheckboxes={resetCheckboxes}
        removeCheckedIds={removeCheckedIds}
        conversationsParams={conversationsParams}
      />
    </>
  );
};

Body.defaultProps = {
  person: undefined,
  siteVisitor: undefined,
  selectedConversation: null
};

Body.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  removeCheckedIds: PropTypes.func.isRequired,
  onOpenComposeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  // Conversations stuff
  person: PropTypes.instanceOf(Object),
  siteVisitor: PropTypes.instanceOf(Object),
  selectedConversation: PropTypes.instanceOf(Object),
  conversations: PropTypes.instanceOf(Object).isRequired,
  conversationsParams: PropTypes.instanceOf(Object).isRequired,
  // Events stuff
  tabName: PropTypes.string.isRequired,
  openSlideout: PropTypes.bool.isRequired
};

const mapStateToProps = ({
  contactEvents: { tabName },
  conversations: { person, site_visitor: siteVisitor, conversation: conversations, selectedConversation }
}) => {
  return {
    // Conversations stuff
    person,
    siteVisitor,
    conversations,
    selectedConversation,
    // Events stuff
    tabName
  };
};

export default withCheckboxes(connect(mapStateToProps)(Body));
