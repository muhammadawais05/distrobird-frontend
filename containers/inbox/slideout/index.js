import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useMemo, useCallback } from "react";

import usePersonSlideout from "../../../components/hooks/people/usePersonSlideout";
import { updateConversations } from "../../../reducers/inbox/conversationsReducer";
import { replaceContactEvents } from "../../../reducers/inbox/contactEventsReducer";

const tabs = ["About", "Site Visit", "Attachments"];

const Component = ({
  auth,
  online,
  tabName,
  resource, // todo .. prop .. stabilize too
  clearbitData, // todo .. prop .. stabilize too
  selectedConversation
}) => {
  const dispatch = useDispatch();

  // todo consider making slideout fetch person, clearbit data in some cases

  const closeSlideout = useCallback(() => {
    dispatch(replaceContactEvents({ openSlideout: false }));
  }, [dispatch]);

  // To update person or site vistor object in state ... Eventually this needs to support site_visitor chats
  const updateResource = useCallback(
    ({ person }) => {
      dispatch(updateConversations({ person }));
    },
    [dispatch]
  );

  /* TODO we need to ensure every person has conversation data to avoidl conversation check here
    https://github.com/WithRelay/alto_frontend/commit/e51a3437279ca19a4c188d47cebe7410104b6272
    */
  const slideOutData = useMemo(
    () => (selectedConversation?.id ? { conversation_id: selectedConversation.id } : {}),
    [selectedConversation?.id]
  );

  const { slideoutData } = usePersonSlideout({
    auth,
    tabs,
    online,
    resource,
    open: true,
    clearbitData,
    closeSlideout,
    updateResource,
    data: slideOutData,
    defaultTab: tabName,
    resourceType: "person"
  });

  return slideoutData;
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  tabName: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object).isRequired // todo reconsider how opening slideout from calls affects this since conversation data might not be ready .. not really
};

export default Component;
