import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useCallback, useState } from "react";
import { Field, Form } from "react-final-form";

import Image from "../../../../../../components/image";
import { FORM_SUBSCRIPTION } from "../../../../../../config/form";
import moveSvg from "../../../../../../public/images/move-msg.svg";
import Dropdown from "../../../../../../components/dropdowns/dropdown";
import emailInboxAssignablesSearch from "../../../../../emailInboxAssignables/emailInboxAssignablesSearch";

const stopPropagation = (e) => e.stopPropagation();

const ThreadOptions = ({ online, auth }) => {
  const dispatch = useDispatch();

  const [params] = useState({
    // assignable_id: assignableId,
    // assignable_type: getModel(assignableType),
    // type: "for_other_assignable_email_inboxes"
  });

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.email_inbox_assignable) errors.email_inbox_assignable = "Required";

    return errors;
  }, []);

  const onSubmit = useCallback(
    ({ email_inbox_assignable: { value } }) => {
      dispatch()
        // reassignEmailInboxAssignable(value, { assignable_id: assignableId, assignable_type: getModel(assignableType) })
        .then((res) => {})
        .catch();
    },
    [dispatch]
  );

  const trigger = useCallback(({ onClick }) => {
    const onImgClick = (e) => {
      e.stopPropagation();
      onClick();
    };

    return (
      <div className="dropdown-trigger" aria-haspopup="true" aria-controls="dropdown-menu2">
        <a className="dropdown-move-link" title="move message" alt="icon">
          <Image onClick={onImgClick} src={moveSvg} alt="options icon" />
        </a>
      </div>
    );
  }, []);

  const child = useCallback(() => {
    return (
      <div className="dropdown-content" onClick={stopPropagation}>
        <Form
          onSubmit={onSubmit}
          validate={validate}
          subscription={FORM_SUBSCRIPTION}
          render={({ hasValidationErrors, submitting, handleSubmit }) => {
            return (
              <form onSubmit={handleSubmit}>
                <div className="dropdown-item input-group">
                  <label htmlFor="" className="input-label">
                    Select Email
                  </label>
                  <Field
                    usePortal // todo
                    clearable
                    searchable
                    auth={auth}
                    online={online}
                    params={params}
                    placeholder="Select email"
                    name="email_inbox_assignable"
                    component={emailInboxAssignablesSearch}
                  />
                </div>
                <hr className="dropdown-divider" />
                <div className="dropdown-item input-group ">
                  <button
                    type="submit"
                    disabled={hasValidationErrors || submitting}
                    className="button is-fullwidth is-dark is-rounded"
                  >
                    <b>Move message</b>
                  </button>
                </div>
              </form>
            );
          }}
        />
      </div>
    );
  }, [auth, onSubmit, online, params, validate]);

  return (
    <div className="conversation-more">
      <div className="dropdown conversation-message-owner">
        <Dropdown
          Child={child}
          Trigger={trigger}
          contentWrapperClassName="dropdown-menu assign-conversation is-opened move-message"
        />
      </div>
    </div>
  );
};

ThreadOptions.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ThreadOptions;
