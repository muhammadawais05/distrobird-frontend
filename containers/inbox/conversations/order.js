import PropTypes from "prop-types";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../reducers/inbox/contactEventsReducer";
import {
  replaceConversations,
  initialState as INITIAL_CONVERSATIONS_STATE
} from "../../../reducers/inbox/conversationsReducer";
import { stringifyUrlAndParams } from "../../../lib/object";
import Dropdown from "../../../components/dropdowns/dropdown";
import getConversations from "../../../actions/conversations/getConversations";

const Order = ({ path, selectedInbox, conversationsParams, afterConversationData }) => {
  const dispatch = useDispatch();

  const onOrderByClick = useCallback(
    (orderBy) => {
      const newParams = { ...conversationsParams, cursor: undefined, order_by: orderBy };

      dispatch(replaceConversations({ ...INITIAL_CONVERSATIONS_STATE, params: newParams }));

      // TODO should I add path and params to initial state??
      dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, loading: false }));

      dispatch(getConversations(stringifyUrlAndParams(path, newParams))).then((res) => {
        afterConversationData(res, selectedInbox);
      });
    },
    [afterConversationData, dispatch, conversationsParams, selectedInbox, path]
  );

  const trigger = useCallback(
    ({ onClick }) => (
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="true"
        aria-controls="dropdown-menu3"
        className="button is-outlined dropdown-trigger sort more-actions"
      >
        <i className="fas fa-sort-alpha-down options-icon" />
      </button>
    ),
    []
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <div className="dropdown-content">
        <a
          className={`dropdown-item${conversationsParams.order_by === "newest" ? " is-active" : ""}`}
          onClick={() => {
            onOrderByClick("newest");
            closeDropdown();
          }}
        >
          <span className="filter-option">Newest</span>
          <i className="fas fa-check fa-sm" />
        </a>
        <a
          className={`dropdown-item${conversationsParams.order_by === "oldest" ? " is-active" : ""}`}
          onClick={() => {
            onOrderByClick("oldest");
            closeDropdown();
          }}
        >
          <span className="filter-option">Oldest</span>
          <i className="fas fa-check fa-sm" />
        </a>
        <a
          className={`dropdown-item${conversationsParams.order_by === "waiting_longest" ? " is-active" : ""}`}
          onClick={() => {
            onOrderByClick("waiting_longest");
            closeDropdown();
          }}
          style={{
            backgroundColor: conversationsParams.filter_by === "unassigned" ? "red" : ""
          }}
        >
          <span className="filter-option">Waiting longest</span>
          <i className="fas fa-check fa-sm" />
        </a>
      </div>
    ),
    [onOrderByClick, conversationsParams.filter_by, conversationsParams.order_by]
  );

  return (
    <div className="header-action dropdown sort">
      <Dropdown Child={child} Trigger={trigger} contentWrapperClassName="dropdown-menu task-owner is-opened" />
    </div>
  );
};

Order.propTypes = {
  path: PropTypes.string.isRequired,
  afterConversationData: PropTypes.func.isRequired,
  selectedInbox: PropTypes.instanceOf(Object).isRequired,
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

export default Order;
