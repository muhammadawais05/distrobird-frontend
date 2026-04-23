import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useEffect, useCallback } from "react";

import getPath from "../../config/url";
import EmptyState from "../../components/empty";
import { formatTableDate } from "../../lib/dateUtil";
import TableDropdown from "./pendingInvitesDropdown";
import updatePrompt from "../../actions/prompt/updatePrompt";
import { getImageOrIcon } from "../../lib/resourceUtil/people";
import useWithSwrPages from "../../components/swr/withSwrPages";
import generalNotification from "../../lib/notifications/general";
import getInvitations from "../../actions/invitations/getInvitations";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, tableRowHeight } from "../../lib/object";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import resendInvitation from "../../actions/invitations/resendInvitation";
import destroyInvitation from "../../actions/invitations/destroyInvitation";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const PendingInvites = ({
  auth,
  online,
  openToastr,
  tableHeight,
  updatePrompt,
  getInvitations,
  resendInvitation,
  destroyInvitation,
  setAfterInviteMember
}) => {
  const infiniteLoaderRef = useRef();
  const selectedInvitationId = useRef();

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("invitationsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const {
    data,
    loadMore,
    isLoadingMore,
    isReachingEnd,
    onAdd: onInvitationAdd,
    onDelete: onInvitationDelete
  } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "invitation",
    fetcher: getInvitations
  });

  const invitationIds = useMemo(() => {
    return Object.keys(data?.invitation || {}).reverse();
  }, [data?.invitation]);

  useEffect(() => {
    setAfterInviteMember((obj) => {
      onInvitationAdd(obj);
      infiniteLoaderRef.current.scrollToIndex(0);
    });
  });

  const groupCounts = useMemo(() => {
    return invitationIds.length ? [invitationIds.length] : [];
  }, [invitationIds.length]);

  const setSelectedInvitationId = useCallback((invitationId) => {
    selectedInvitationId.current = invitationId;
  }, []);

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const resend = useCallback(() => {
    if (!online) return undefined;

    dispatchOtherReplay(resend);

    return resendInvitation(selectedInvitationId.current).then((res) => {
      onInvitationAdd(res);
      openToastr(
        generalNotification({
          resource: "teams",
          notificationText: "Invitation resent successfully"
        })
      );
      closePrompt();
    });
  }, [closePrompt, onInvitationAdd, online, openToastr, resendInvitation]);

  const handleResendModal = useCallback(() => {
    const {
      attributes: { email }
    } = data.invitation[selectedInvitationId.current];
    updatePrompt({
      open: true,
      callback: resend,
      headerText: "Resend invite",
      message: `Resend invite to ${email}?`
    });
  }, [data?.invitation, resend, updatePrompt]);

  const destroy = useCallback(() => {
    if (!online) return undefined;

    dispatchOtherReplay(destroy);

    return destroyInvitation(selectedInvitationId.current).then(() => {
      onInvitationDelete(selectedInvitationId.current);
      openToastr(
        generalNotification({
          resource: "teams",
          notificationText: "Invitation cacelled successfully"
        })
      );
      closePrompt();
    });
  }, [closePrompt, destroyInvitation, onInvitationDelete, online, openToastr]);

  const handleDeleteModal = useCallback(() => {
    const {
      attributes: { email }
    } = data.invitation[selectedInvitationId.current];
    updatePrompt({
      open: true,
      callback: destroy,
      headerText: "Cancel invite",
      message: `Cancel invitation sent to to ${email}?`
    });
  }, [data?.invitation, destroy, updatePrompt]);

  const renderInvitationRows = useCallback(
    (index) => {
      const invitation = data.invitation[invitationIds[index]];
      const { attributes } = invitation;
      const inviter = data.user[attributes.inviter_id];
      return (
        <div className="table-row" key={invitation.id}>
          <div className="table-cell">{index + 1}</div>
          <div className="table-cell">{attributes.email}</div>
          <div className="table-cell">
            {inviter ? (
              <div className="table-contact-group">
                {getImageOrIcon({
                  initial: inviter.attributes.name[0],
                  colorCode: inviter.attributes.color_code,
                  imageUrl: inviter.attributes.profile_picture_thumbnail
                })}
                <div className="table-contact-name">{inviter.attributes.name}</div>
              </div>
            ) : (
              "--"
            )}
          </div>
          <div className="table-cell">{formatTableDate(attributes.updated_at)}</div>
          <div className="table-cell">
            <span className="table-label">{attributes.is_active ? "Pending" : "Expired"}</span>
          </div>
          <div className="table-cell has-options">
            <TableDropdown
              id={invitation.id}
              handleDeleteModal={handleDeleteModal}
              handleResendModal={handleResendModal}
              setSelectedInvitationId={setSelectedInvitationId}
            />
          </div>
        </div>
      );
    },
    [data?.invitation, data?.user, handleDeleteModal, handleResendModal, invitationIds, setSelectedInvitationId]
  );

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const renderInvitationsHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">#</div>
          <div className="table-cell">Email</div>
          <div className="table-cell">Invited by</div>
          <div className="table-cell">Date invited</div>
          <div className="table-cell">Status</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  const renderEmptyState = useCallback(() => <EmptyState type="invite-member" />, []);

  return (
    <div
      className="table fixed-width is-fullwidth is-hoverable"
      style={tableHeight ? { height: `calc(100vh - ${tableHeight}px)` } : {}}
    >
      <div className="table-body">
        <GroupedTable
          loadMore={loadMore}
          loading={isLoadingMore}
          groupCounts={groupCounts}
          skeleton={renderSkeleton}
          contentIds={invitationIds}
          loaderRef={infiniteLoaderRef}
          isReachingEnd={isReachingEnd}
          fixedItemHeight={tableRowHeight}
          noContentRenderer={renderEmptyState}
          groupContent={renderInvitationsHeader}
          renderContentRow={renderInvitationRows}
        />
      </div>
    </div>
  );
};

PendingInvites.defaultProps = {
  tableHeight: undefined
};

PendingInvites.propTypes = {
  tableHeight: PropTypes.number,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getInvitations: PropTypes.func.isRequired,
  resendInvitation: PropTypes.func.isRequired,
  destroyInvitation: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setAfterInviteMember: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  getInvitations,
  resendInvitation,
  destroyInvitation
})(PendingInvites);
