import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import EmailInboxRow from "./row";
import AssignModal from "./assignModal";
import getPath from "../../../../config/url";
import {
  EDIT_EMAIL_INBOX_ASSIGNABLES,
  DELETE_EMAIL_INBOX_ASSIGNABLES,
  ASSIGN_OR_UNASSIGN_EMAIL_INBOX_ASSIGNABLES
} from "../../../../config/ability/constants";
import Image from "../../../../components/image";
import { checkMemberCan } from "../../can/member";
import getModel from "../../../../config/modelMap";
import DistroModal from "../../../../components/modal";
import SuspenseComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import Summary from "../../../../components/skeletons/emailInboxes/summary";
import emptyBoxIllustrationImage from "../../../../public/images/empty-box-illustration.png";
import getEmailInboxAssignables from "../../../../actions/emailInboxAssignables/getEmailInboxAssignables";

const EDIT_ACTIONS = [EDIT_EMAIL_INBOX_ASSIGNABLES];
const DELETE_ACTIONS = [DELETE_EMAIL_INBOX_ASSIGNABLES];
const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_EMAIL_INBOX_ASSIGNABLES];

const List = ({
  auth,
  online,
  canCreate,
  assignable,
  assignableType,
  toggleAddChannelModal,
  getEmailInboxAssignables
}) => {
  const params = useRef({});

  const [redirecting, setRedirecting] = useState(false);
  const [openAssignModal, setOpenAssignModal] = useState(false);

  const canAssign = checkMemberCan({
    auth,
    record: assignable,
    actions: ASSIGN_ACTIONS
  });

  const canEdit = checkMemberCan({
    auth,
    record: assignable,
    actions: EDIT_ACTIONS
  });

  const canDelete = checkMemberCan({ auth, actions: DELETE_ACTIONS });

  const toggleOpenAssignModal = useCallback(() => {
    return setOpenAssignModal((state) => !state);
  }, []);

  useEffect(() => {
    if (!canAssign && openAssignModal) toggleOpenAssignModal();
  }, [canAssign, openAssignModal, toggleOpenAssignModal]);

  const baseUrl = useMemo(() => {
    if (assignable?.id && auth.organization?.id) {
      params.current = {
        per_page: "all",
        type: "for_settings",
        assignable_id: assignable.id,
        assignable_type: getModel(assignableType)
      };

      return getPath("emailInboxAssignablesPath", { organization_id: auth.organization.id }).route;
    }

    return "";
  }, [assignable?.id, assignableType, auth.organization?.id]);

  const { data, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: params.current,
    fetcher: getEmailInboxAssignables
  });

  const emailInboxAssignables = useMemo(() => {
    return data?.email_inbox_assignable ? Object.values(data.email_inbox_assignable).reverse() : [];
  }, [data?.email_inbox_assignable]);

  const isEmpty = data !== undefined && !emailInboxAssignables.length;

  const renderEmptyState = useCallback(() => {
    return (
      <div className="empty-state-container">
        <Image alt="empty state" className="empty-box" src={emptyBoxIllustrationImage} />
        <h3 className="empty-state-title">No configured emails yet</h3>
        {(canAssign || canCreate) && (
          <>
            <p>
              To configure and assign a shared inbox to yourself, e.g <br /> hello@, support@, click on the button below
            </p>
            <br />
          </>
        )}
        {canAssign && (
          <button type="button" onClick={toggleOpenAssignModal} className="button is-outlined is-rounded">
            <b>Assign email inbox</b>
          </button>
        )}
        &nbsp; &nbsp;
        {canCreate && (
          <button type="button" onClick={toggleAddChannelModal} className="button is-dark is-rounded">
            <b>Add email inbox</b>
          </button>
        )}
      </div>
    );
  }, [canAssign, canCreate, toggleOpenAssignModal, toggleAddChannelModal]);

  const renderEmailInboxes = useCallback(() => {
    return emailInboxAssignables.map((eia) => (
      <EmailInboxRow
        auth={auth}
        key={eia.id}
        online={online}
        canEdit={canEdit}
        canDelete={canDelete}
        assignable={assignable}
        redirecting={redirecting}
        emailInboxAssignableId={eia.id}
        setRedirecting={setRedirecting}
        assignableType={assignableType}
        mutateDataResource={mutateDataResource}
        emailInbox={data.email_inbox[eia.attributes.email_inbox_id]}
      />
    ));
  }, [
    auth,
    data,
    online,
    canEdit,
    canDelete,
    assignable,
    redirecting,
    assignableType,
    mutateDataResource,
    emailInboxAssignables
  ]);

  const renderSkeleton = useCallback(() => <Summary />, []);

  const renderAssignModal = () => (
    <DistroModal open={openAssignModal} closeModal={toggleOpenAssignModal} modalClass="assign-number-modal relay-modal">
      <AssignModal
        auth={auth}
        online={online}
        mutateData={mutateData}
        assignableId={assignable?.id}
        assignableType={assignableType}
        onCloseModal={toggleOpenAssignModal}
      />
    </DistroModal>
  );

  return (
    <>
      {renderAssignModal()}

      <div className="settings-tab-inner-flex">
        <div>
          <h3 className="settings-tab-title">Email Inboxes</h3>
          {!isEmpty && <p>Configure and assign a shared inbox to yourself, e.g. hello@, support@, etc</p>}
        </div>
      </div>
      {isEmpty ? (
        <>
          {renderEmptyState()}
          <div className="settings-misc-content-container">
            <hr />
          </div>
        </>
      ) : (
        <div className="settings-misc-content-container no-scroll">
          <SuspenseComponent hasData auth={auth} data={data} skeleton={renderSkeleton} component={renderEmailInboxes} />
          <hr />
        </div>
      )}
    </>
  );
};

List.defaultProps = {
  assignable: undefined
};

List.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  assignable: PropTypes.instanceOf(Object),
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleAddChannelModal: PropTypes.func.isRequired,
  getEmailInboxAssignables: PropTypes.func.isRequired
};

export default connect(null, { getEmailInboxAssignables })(List);
