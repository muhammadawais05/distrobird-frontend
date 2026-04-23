import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import { checkMemberCan } from "../../common/can/member";
import closeImage from "../../../public/images/close.svg";
import TagInput from "../../../components/inputs/tagInput";
import SuspenseComponent from "../../../components/suspense";
import { useWithSWR } from "../../../components/swr/withSWR";
import getStatuses from "../../../actions/statuses/getStatuses";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import createStatus from "../../../actions/statuses/createStatus";
import destroyStatus from "../../../actions/statuses/destroyStatus";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, parse422Errors } from "../../../lib/object";
import OrgStatuses from "../../../components/skeletons/organization/statuses";
import { READ_STATUS, CREATE_STATUS, DELETE_STATUS } from "../../../config/ability/constants";

const EMPTY_OBJECT = {};

const Statuses = ({ auth, online, openToastr, getStatuses, createStatus, updatePrompt, destroyStatus }) => {
  const submit = useRef();
  const mutate = useRef();
  const newStatus = useRef();
  const mutateResource = useRef();
  const selectedStatusIndex = useRef("");
  const [error, setError] = useState(null);
  const [inputAttributes, setInputAttributes] = useState({});

  const canView = checkMemberCan({ auth, actions: [READ_STATUS] });
  const canCreate = checkMemberCan({ auth, actions: [CREATE_STATUS] });
  const canDelete = checkMemberCan({ auth, actions: [DELETE_STATUS] });

  const enableInput = useCallback(() => setInputAttributes({}), []);

  const disableInput = useCallback((obj = {}) => setInputAttributes({ ...obj, disabled: "disabled" }), []);

  const baseUrl = useMemo(() => {
    if (auth.organization && canView) {
      return getPath("statusesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return undefined;
  }, [auth.organization, canView]);

  const setCallbacks = useCallback(({ mutateData, mutateDataResource }) => {
    mutate.current = mutateData;
    mutateResource.current = mutateDataResource;
  }, []);

  const { data: statusesData } = useWithSWR({
    auth,
    online,
    baseUrl,
    setCallbacks,
    fetcher: getStatuses
  });

  const statuses = useMemo(() => {
    if (!statusesData) return [];

    disableInput();
    const data = Object.values(statusesData.status).map((status) => ({
      id: status.id,
      name: status.attributes.name,
      isDefault: status.attributes.is_default
    }));
    enableInput();
    return data;
  }, [disableInput, enableInput, statusesData]);

  const onSubmit = useCallback(() => {
    if (!online) return undefined;

    disableInput({ creating: "creating" });
    return createStatus({ name: newStatus.current.name, is_default: false })
      .then((res) => {
        mutate.current(res);
        openToastr(
          generalNotification({
            resource: "organizations",
            notificationText: "New status added successfully"
          })
        );
      })
      .catch((err) => parse422Errors(err, setError))
      .finally(() => enableInput());
  }, [online, disableInput, createStatus, openToastr, enableInput]);

  const removeError = useCallback(() => {
    setTimeout(() => {
      setError(null);
    }, 2000);
  }, []);

  const deleteStatus = useCallback(
    (id) => {
      if (!online || !auth.organization?.id) return undefined;

      disableInput({ deleting: "deleting" });
      dispatchOtherReplay(deleteStatus, id);
      return destroyStatus(id)
        .then(() => {
          mutateResource.current("status", id);
          openToastr(
            generalNotification({
              resource: "organizations",
              notificationText: "Status deleted successfully"
            })
          );
        })
        .finally(() => {
          enableInput();
          updatePrompt({ open: false });
        });
    },
    [online, openToastr, enableInput, disableInput, updatePrompt, destroyStatus, auth.organization?.id]
  );

  const onHandleDelete = useCallback(
    (index) => {
      if (inputAttributes.deleting || !canDelete) return;

      setError(null);
      selectedStatusIndex.current = index;
      const status = statusesData.status[statuses[index].id];
      const {
        id,
        attributes: { name, is_default: isDefault, members_count: membersCount }
      } = status;

      if (isDefault) {
        setError({ detail: "You can't remove default statuses" });
        removeError();
        return;
      }

      updatePrompt({
        open: true,
        headerText: "Delete status?",
        callback: () => deleteStatus(id),
        disableWith: online ? undefined : "Yes",
        message: `Warning: There ${pluralize("is", membersCount)} ${membersCount} ${pluralize(
          "member",
          membersCount
        )} currently in ${name} status. Deleting will move these members to Offline status`
      });
    },
    [
      online,
      statuses,
      canDelete,
      removeError,
      deleteStatus,
      updatePrompt,
      statusesData?.status,
      inputAttributes.deleting
    ]
  );

  const onHandleAddition = useCallback(
    (status) => {
      if (inputAttributes.creating || !canCreate) return;

      setError(null);
      newStatus.current = status;
      submit.current(new Event("submit", { cancelable: true }));
    },
    [canCreate, inputAttributes.creating]
  );

  const statusPlaceholder = useCallback(() => {
    if (inputAttributes.creating) return "Adding...";
    if (inputAttributes.deleting) return "Removing...";

    return "Add status";
  }, [inputAttributes.creating, inputAttributes.deleting]);

  const tagComponent = useCallback(({ tag, onDelete }) => {
    return tag.isDefault ? (
      <div className="settings-dynamic-item permanent">{tag.name}</div>
    ) : (
      <div className="settings-dynamic-item">
        {tag.name}
        <Image alt="cancel" onClick={onDelete} src={closeImage} className="settings-dynamic-cancel" />
      </div>
    );
  }, []);

  return (
    <div className="profile-settings-wrapper">
      <div className="settings-form-container narrow">
        <div className="settings-form-inner">
          <Form
            onSubmit={onSubmit}
            subscription={EMPTY_OBJECT}
            render={({ handleSubmit }) => {
              submit.current = handleSubmit;
              return (
                <form onSubmit={handleSubmit}>
                  <div className="settings-title-container">
                    <h3 className="settings-form-title">Offline status</h3>
                    <p>
                      Provide team members a list of Off-duty statuses (e.g. Lunch, Training/Coaching etc.) to pick from
                    </p>
                  </div>
                  <div className="settings-tag-fields">
                    {error && <p className="error-toast">{error.detail}</p>}
                    <SuspenseComponent
                      hasData
                      auth={auth}
                      data={statusesData}
                      skeleton={OrgStatuses}
                      component={() => (
                        <Field
                          name="name"
                          tags={statuses}
                          component={TagInput}
                          allowNew={canCreate}
                          tagComponent={tagComponent}
                          handleDelete={onHandleDelete}
                          placeholder={statusPlaceholder()}
                          handleAddition={onHandleAddition}
                          inputAttributes={inputAttributes}
                        />
                      )}
                    />
                  </div>
                </form>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
};

Statuses.propTypes = {
  online: PropTypes.bool.isRequired,
  getStatuses: PropTypes.func.isRequired,
  createStatus: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  destroyStatus: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getStatuses,
  openToastr,
  updatePrompt,
  createStatus,
  destroyStatus
})(Statuses);
