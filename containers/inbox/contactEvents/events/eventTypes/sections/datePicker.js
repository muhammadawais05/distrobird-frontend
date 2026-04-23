import dayjs from "dayjs";
import PropTypes from "prop-types";
import isString from "lodash/isString";
import { useDispatch } from "react-redux";
import { useState, useCallback } from "react";

import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../../../../reducers/inbox/contactEventsReducer";
import { stringifyUrlAndParams } from "../../../../../../lib/object";
import DatePicker from "../../../../../../components/inputs/datePicker";
import { setContactEventLoadingFalse } from "../../../../../../lib/resourceUtil/inbox";
import showConversationEvents from "../../../../../../actions/conversations/showConversationEvents";
import useLiteHandleContactEventData from "../../../../../../components/hooks/inbox/contactEvents/useLiteHandleContactEventData";

const dateFormat = "YYYY-MM-DD";
const OPTIONS = { inline: true, maxDate: "today" };

const Component = ({ auth, path, params, online, closeDropdown, selectedConversationId }) => {
  const dispatch = useDispatch();

  const [selectedDate, setSelectedDate] = useState(() => dayjs().format(dateFormat));

  const { onContactEventData } = useLiteHandleContactEventData({ selectedConversationId });

  const onShowConversationEvents = useCallback(
    (newDate) => {
      if (!online || !auth.organization?.id) return;

      const newParams = { ...params, event_at: newDate };

      const url = stringifyUrlAndParams(path, newParams);

      dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, params: newParams }));

      dispatch(showConversationEvents(url))
        .then((response) => {
          onContactEventData([{ response, direction: "newest" }, selectedConversationId]);
        })
        .catch(() => {
          setContactEventLoadingFalse();
        });
    },
    [auth.organization?.id, onContactEventData, online, params, path, dispatch, selectedConversationId]
  );

  const onChange = useCallback(
    (date) => {
      const newDate = isString(date) ? date : dayjs(date[0]).format(dateFormat);
      setSelectedDate(newDate);
      onShowConversationEvents(newDate);
      closeDropdown();
    },
    [closeDropdown, onShowConversationEvents]
  );

  return null;

  return (
    <div className="dropdown-content">
      <DatePicker options={OPTIONS} value={selectedDate} onChange={onChange} />
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  closeDropdown: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  selectedConversationId: PropTypes.number.isRequired
};

export default Component;
