import PropTypes from "prop-types";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

import getModel from "../../../config/modelMap";
import {
  replaceConversations,
  initialState as INITIAL_CONVERSATIONS_STATE
} from "../../../reducers/inbox/conversationsReducer";
import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../reducers/inbox/contactEventsReducer";
import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import Dropdown from "../../../components/dropdowns/dropdown";
import { capitalize, stringifyUrlAndParams } from "../../../lib/object";
import getConversations from "../../../actions/conversations/getConversations";
import useLiteHandleConversationData from "../../../components/hooks/inbox/conversations/useLiteHandleConversationData";

const Nav = ({ auth, path, params, online, inboxes, selectedInbox, onOpenComposeModal }) => {
  const dispatch = useDispatch();

  let source;

  if (selectedInbox?.category && selectedInbox?.categoryId) {
    source =
      inboxes?.[`${selectedInbox.category}-${selectedInbox.categoryId}`]?.[selectedInbox?.source]?.[
        selectedInbox?.sourceId
      ];

    if (source) {
      // TODO
      console.log(source, 333333333333333333333333333333333);
    } else if (!selectedInbox.source && !selectedInbox.sourceId) {
      // todo??
      // fetch from member
    }
  }

  const isMemberInbox = params.assignable_type === getModel("member");

  const { onLiteConversationData } = useLiteHandleConversationData({ selectedInbox });

  const onFilterClick = useCallback(
    (filterBy) => {
      const newParams = { ...params, cursor: undefined, filter_by: filterBy };

      if (filterBy === "unassigned") newParams.order_by = "newest";

      dispatch(replaceConversations({ ...INITIAL_CONVERSATIONS_STATE, params: newParams }));

      dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, loading: false }));

      dispatch(getConversations(stringifyUrlAndParams(path, newParams)))
        .then((response) => {
          onLiteConversationData([{ ...response, loading: false }, selectedInbox]);
        })
        .catch();
    },
    [params, dispatch, path, onLiteConversationData, selectedInbox]
  );

  const trigger = useCallback(
    ({ onClick }) => {
      return (
        <p onClick={onClick} aria-haspopup="true" aria-controls="dropdown-menu3" className="subtitle dropdown-trigger">
          <span>{capitalize((params.filter_by === "active" ? "open" : params.filter_by) || "")} 142</span>{" "}
          <span className="icon is-small">
            <i className="fas fa-angle-down" aria-hidden="true" />
          </span>
        </p>
      );
    },
    [params.filter_by]
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <div className="dropdown-content">
        <a
          className="dropdown-item"
          onClick={() => {
            onFilterClick("active");
            closeDropdown();
          }}
        >
          Open 98
        </a>
        <a
          className="dropdown-item"
          onClick={() => {
            onFilterClick("archived");
            closeDropdown();
          }}
        >
          Archived 871
        </a>
        {/* <a
          className="dropdown-item"
          onClick={() => {
            onFilterClick("snoozed");
            closeDropdown();
          }}
        >
          Snoozed 232
        </a> */}
        <a
          className="dropdown-item"
          onClick={() => {
            onFilterClick("assigned");
            closeDropdown();
          }}
          style={{
            backgroundColor: isMemberInbox ? "red" : ""
          }}
        >
          Assigned 142
        </a>
        <a
          className="dropdown-item"
          onClick={() => {
            onFilterClick("unassigned");
            closeDropdown();
          }}
          style={{
            backgroundColor: isMemberInbox ? "red" : ""
          }}
        >
          Unassigned 25
        </a>
      </div>
    ),
    [isMemberInbox, onFilterClick]
  );

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <div className="dropdown">
              <Dropdown
                Child={child}
                Trigger={trigger}
                contentWrapperClassName="dropdown-menu sm-filter-options is-opened"
              />
            </div>
          </div>
        </div>
        <div className="level-right">
          <div className="level-item header-icon-wrapper qtip tip-bottom" data-tip="Tasks">
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
          <div className="level-item">
            <button className="header-action button is-link" type="button" onClick={onOpenComposeModal}>
              Compose
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

Nav.defaultProps = {
  selectedInbox: undefined
};

Nav.propTypes = {
  path: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  onOpenComposeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  inboxes: PropTypes.instanceOf(Object).isRequired
};

export default Nav;
