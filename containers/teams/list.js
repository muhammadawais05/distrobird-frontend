import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import TeamRow from "./row";
import TeamDeleteModal from "./deleteModal";
import DistroModal from "../../components/modal";
import { tableRowHeight } from "../../lib/object";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const TeamsList = ({
  auth,
  data,
  online,
  onDelete,
  loadMore,
  openToastr,
  tableHeight,
  isLoadingMore,
  isReachingEnd,
  triggerEditTeam,
  organizationStat
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const selectedTeamId = useRef();
  const infiniteLoaderRef = useRef();

  const setTeamId = useCallback((teamId) => {
    selectedTeamId.current = teamId;
  }, []);

  const teamIds = useMemo(() => {
    return Object.keys(data?.team || {}).reverse();
  }, [data?.team]);

  const groupCounts = useMemo(() => {
    return teamIds.length ? [teamIds.length] : [];
  }, [teamIds.length]);

  const handleDeleteModal = useCallback(
    (id) => {
      setTeamId(id);
      setShowDeleteModal(!showDeleteModal);
    },
    [setTeamId, showDeleteModal]
  );

  const renderTeamRows = useCallback(
    (index) => {
      const team = data.team[teamIds[index]];
      const member = data.member[team.attributes.member_id];
      return (
        <TeamRow
          auth={auth}
          team={team}
          key={team.id}
          index={index}
          member={member}
          triggerEditTeam={triggerEditTeam}
          handleDeleteModal={handleDeleteModal}
        />
      );
    },
    [auth, data.member, data.team, handleDeleteModal, teamIds, triggerEditTeam]
  );

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const afterTeamDelete = useCallback(() => {
    setShowDeleteModal(false);
    onDelete(selectedTeamId.current);
    openToastr(
      generalNotification({
        resource: "teams",
        notificationText: `Team deleted successfully`
      })
    );
  }, [onDelete, openToastr]);

  const renderTeamHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">#</div>
          <div className="table-cell">Name</div>
          <div className="table-cell">Created by</div>
          <div className="table-cell">Size</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  const renderTeamDeleteModal = useCallback(() => {
    return (
      <DistroModal
        open={showDeleteModal}
        closeModal={handleDeleteModal}
        modalClass="delete-team-member-modal relay-modal"
      >
        <TeamDeleteModal
          auth={auth}
          online={online}
          afterDelete={afterTeamDelete}
          onCloseModal={handleDeleteModal}
          organizationStat={organizationStat}
          selectedTeam={data?.team?.[selectedTeamId.current]}
        />
      </DistroModal>
    );
  }, [showDeleteModal, handleDeleteModal, auth, online, afterTeamDelete, organizationStat, data?.team]);

  return (
    <>
      {renderTeamDeleteModal()}
      <div
        className="table fixed-width is-fullwidth is-hoverable"
        style={tableHeight ? { height: `calc(100vh - ${tableHeight}px)` } : {}}
      >
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            contentIds={teamIds}
            loading={isLoadingMore}
            skeleton={renderSkeleton}
            groupCounts={groupCounts}
            loaderRef={infiniteLoaderRef}
            isReachingEnd={isReachingEnd}
            groupContent={renderTeamHeader}
            fixedItemHeight={tableRowHeight}
            renderContentRow={renderTeamRows}
          />
        </div>
      </div>
    </>
  );
};

TeamsList.defaultProps = {
  tableHeight: undefined
};

TeamsList.propTypes = {
  tableHeight: PropTypes.number,
  online: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  loadMore: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  isLoadingMore: PropTypes.bool.isRequired,
  isReachingEnd: PropTypes.bool.isRequired,
  triggerEditTeam: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr })(TeamsList);
