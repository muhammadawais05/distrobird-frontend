import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useRef, useCallback } from "react";

import {
  replaceContactEvents,
  initialState as INITIAL_CONTACT_EVENTS_STATE
} from "../../../../reducers/inbox/contactEventsReducer";
import Checkbox from "../../../../components/inputs/checkbox";
import { stringifyUrlAndParams } from "../../../../lib/object";
import { FORM_SUBMISSION_ONLY } from "../../../../config/form";
import Dropdown from "../../../../components/dropdowns/dropdown";
import { setContactEventLoadingFalse } from "../../../../lib/resourceUtil/inbox";
import showConversationEvents from "../../../../actions/conversations/showConversationEvents";
import useLiteHandleContactEventData from "../../../../components/hooks/inbox/contactEvents/useLiteHandleContactEventData";

const Filter = ({ auth, path, online, params, selectedConversation }) => {
  const dispatch = useDispatch();
  const closeDropdownRef = useRef();

  const [filtersCount, setFiltersCount] = useState(5);
  const [initialValues, setInitialValues] = useState({
    status: { outbound: true, draft: true },
    eventable_type: { email: true, sms: true }
  });

  const { onLiteContactEventData } = useLiteHandleContactEventData({
    selectedConversationId: selectedConversation?.id
  });

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return undefined;

      let count = 0;
      const data = {};

      Object.keys(values).forEach((filter) => {
        data[filter] = [];
        Object.keys(values[filter]).forEach((item) => {
          if (values[filter][item]) data[filter].push(item);
        });
        count += data[filter].length;
      });

      setFiltersCount(count);
      setInitialValues(values);

      if ([0, 2].includes(data.status.length)) data.status = "all";
      if ([0, 3].includes(data.eventable_type.length)) data.eventable_type = "all";

      const newParams = { ...params, ...data };

      const url = stringifyUrlAndParams(path, newParams);

      dispatch(replaceContactEvents({ ...INITIAL_CONTACT_EVENTS_STATE, params: newParams }));

      return dispatch(showConversationEvents(url))
        .then((response) => {
          onLiteContactEventData([{ response, direction: "newest" }, selectedConversation.id]);
          closeDropdownRef.current();
        })
        .catch(() => {
          setContactEventLoadingFalse();
        });
    },
    [auth.organization?.id, online, params, onLiteContactEventData, path, dispatch, selectedConversation?.id]
  );

  const trigger = useCallback(
    ({ onClick }) => (
      <button
        type="button"
        aria-haspopup="true"
        aria-controls="dropdown-menu3"
        className="button is-outlined dropdown-trigger"
        onClick={selectedConversation ? onClick : undefined}
      >
        <span>Filters ({filtersCount})</span>
        <span className="icon is-small">
          <i className="fas fa-angle-down" aria-hidden="true" />
        </span>
      </button>
    ),
    [filtersCount, selectedConversation]
  );

  const child = useCallback(
    ({ closeDropdown }) => {
      closeDropdownRef.current = closeDropdown;
      return (
        <Form
          onSubmit={onSubmit}
          initialValues={initialValues}
          subscription={FORM_SUBMISSION_ONLY}
          render={({ handleSubmit, submitting }) => (
            <form onSubmit={handleSubmit} noValidate="">
              <div className="dropdown-content">
                <div className="dropdown-menu-body">
                  <div className="dropdown-item">
                    <div className="checkbox-wrapper">
                      <Field
                        label="Emails"
                        type="checkbox"
                        className="checkbox"
                        component={Checkbox}
                        name="eventable_type[email]"
                        labelclassname="checkbox-label"
                      />
                    </div>
                  </div>
                  <div className="dropdown-item">
                    <div className="checkbox-wrapper">
                      <Field
                        label="SMS"
                        type="checkbox"
                        className="checkbox"
                        component={Checkbox}
                        name="eventable_type[sms]"
                        labelclassname="checkbox-label"
                      />
                    </div>
                  </div>
                  <hr className="dropdown-divider" />
                  <div className="dropdown-item">
                    <div className="checkbox-wrapper">
                      <Field
                        label="Sent"
                        type="checkbox"
                        className="checkbox"
                        component={Checkbox}
                        name="status[outbound]"
                        labelclassname="checkbox-label"
                      />
                    </div>
                  </div>
                  <div className="dropdown-item">
                    <div className="checkbox-wrapper">
                      <Field
                        label="Draft"
                        type="checkbox"
                        className="checkbox"
                        name="status[draft]"
                        component={Checkbox}
                        labelclassname="checkbox-label"
                      />
                    </div>
                  </div>
                </div>
                <div className="dropdown-item tail">
                  <div className="level">
                    <div className="level-left">
                      <div className="level-item">
                        <button type="submit" disabled={submitting || !online} className="button is-small is-outlined">
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
        />
      );
    },
    [initialValues, onSubmit, online]
  );

  return (
    <div className="header-action dropdown ">
      <Dropdown
        Child={child}
        Trigger={trigger}
        contentWrapperClassName="dropdown-menu lg-filter-options right is-opened"
      />
    </div>
  );
};

Filter.defaultProps = {
  selectedConversation: null
};

Filter.propTypes = {
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object)
};

export default Filter;
