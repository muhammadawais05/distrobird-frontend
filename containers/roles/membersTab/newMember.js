import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState, useEffect, useCallback } from "react";

import MembersSearch from "../../members/membersSearch";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import addMembers from "../../../actions/roles/addMembers";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { doNothing, parse422Errors, dispatchOtherReplay, stripValueObject } from "../../../lib/object";

const NewMember = ({ roleId, auth, online, openToastr, mutateData, addMembers }) => {
  const finalForm = useRef();
  const [memberSearchParams, setMemberSearchParams] = useState({
    query: "",
    role_id: roleId,
    type: "for_members_not_having_this_role"
  });

  useEffect(() => {
    finalForm.current?.change("member_ids", []);
    setMemberSearchParams({
      query: "",
      role_id: roleId,
      type: "for_members_not_having_this_role"
    });
  }, [roleId]);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = stripValueObject(values);
      data.id = roleId;

      dispatchOtherReplay(onSubmit, values);

      return addMembers(data)
        .then((response) => {
          openToastr(
            generalNotification({
              resource: "roles",
              notificationText: "Member(s) added successfully"
            })
          );
          finalForm.current.change("member_ids", []);
          mutateData(response);
        })
        .catch((err) => {
          return parse422Errors(err, doNothing);
        });
    },
    [addMembers, mutateData, online, roleId, openToastr]
  );

  return (
    <div className="role-content-item">
      <div className="input-group">
        <label className="input-label">Add members</label>
        <Form
          onSubmit={onSubmit}
          subscription={FORM_SUBSCRIPTION}
          render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
            finalForm.current = form;
            return (
              <div className="input-wrapper">
                <div className="select-option">
                  <Field
                    multi
                    clearable
                    searchable
                    auth={auth}
                    cacheOptions
                    online={online}
                    name="member_ids"
                    component={MembersSearch}
                    params={memberSearchParams}
                    placeholder="Select member(s)"
                    validate={(selected) => (selected?.length ? undefined : "Required")}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className={`button is-rounded${submitting ? " is-loading-custom" : ""}`}
                  disabled={submitting || hasValidationErrors}
                >
                  Save
                </button>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};

NewMember.defaultProps = {};

NewMember.propTypes = {
  online: PropTypes.bool.isRequired,
  roleId: PropTypes.string.isRequired,
  openToastr: PropTypes.func.isRequired,
  addMembers: PropTypes.func.isRequired,
  mutateData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { addMembers, openToastr })(NewMember);
