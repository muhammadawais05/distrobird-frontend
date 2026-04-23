import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useCallback } from "react";

import Row from "./row";
import getPath from "../../config/url";
import { tableRowHeight } from "../../lib/object";
import { getMembers } from "../../actions/members";
import MemberTab from "../../components/skeletons/teams/memberTab";
import useWithSwrPages from "../../components/swr/withSwrPages";
import GroupedTable from "../../components/infiniteLoader/groupedTable";

const MembersList = ({ tableHeight, getMembers, online, auth }) => {
  const onMemberDelete = useRef();
  const params = useRef({ type: "for_org_members_with_roles" });

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("membersPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const setActionCallbacks = useCallback(({ onDelete }) => {
    onMemberDelete.current = onDelete;
  }, []);

  const { data, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "member",
    fetcher: getMembers,
    params: params.current,
    setCallbacks: setActionCallbacks
  });

  const memberIds = useMemo(() => {
    return Object.keys(data?.member || {}).reverse();
  }, [data?.member]);

  const groupCounts = useMemo(() => {
    return memberIds.length ? [memberIds.length] : [];
  }, [memberIds.length]);

  const renderSkeleton = useCallback(() => {
    return <MemberTab />;
  }, []);

  const renderMemberHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">#</div>
          <div className="table-cell">Name</div>
          <div className="table-cell">Email</div>
          {/* <div className="table-cell has-channel-icon" /> */}
          <div className="table-cell">Phone number</div>
          {/* <div className="table-cell has-channel-icon" /> */}
          <div className="table-cell">Role</div>
          <div className="table-cell">Status</div>
        </div>
      </div>
    );
  }, []);

  const renderMemberRow = useCallback(
    (index) => {
      const member = data.member[memberIds[index]];
      const role = data.role[member.attributes.role_id];
      const status = data.status[member.attributes.current_status_id];
      return <Row auth={auth} role={role} index={index} status={status} key={member.id} member={member} />;
    },
    [auth, data.member, data.role, data.status, memberIds]
  );

  return (
    <div
      className="table fixed-width is-fullwidth is-hoverable"
      style={tableHeight ? { height: `calc(100vh - ${tableHeight}px)` } : {}}
    >
      <div className="table-body">
        <GroupedTable
          loadMore={loadMore}
          contentIds={memberIds}
          loading={isLoadingMore}
          skeleton={renderSkeleton}
          groupCounts={groupCounts}
          isReachingEnd={isReachingEnd}
          fixedItemHeight={tableRowHeight}
          groupContent={renderMemberHeader}
          renderContentRow={renderMemberRow}
        />
      </div>
    </div>
  );
};

MembersList.defaultProps = {
  tableHeight: undefined
};

MembersList.propTypes = {
  tableHeight: PropTypes.number,
  online: PropTypes.bool.isRequired,
  getMembers: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getMembers })(MembersList);
