import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import TeamsList from "./list";
import TeamsHeader from "./header";
import getPath from "../../config/url";
import MembersList from "../members/list";
import TeamSlideout from "./team/slideout";
import PendingInvites from "./pendingInvites";
import { getTeams } from "../../actions/teams";
import DistroModal from "../../components/modal";
import DistroTabs from "../../components/distroTabs";
import { checkMemberCan } from "../common/can/member";
import InviteNewMembersModal from "./inviteNewMembersModal";
import { headerHeight, tabsHeight } from "../../lib/object";
import useWithSwrPages from "../../components/swr/withSwrPages";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import { EDIT_TEAMS, READ_TEAMS } from "../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_TEAMS];
const VIEW_ACTIONS = [READ_TEAMS];
const tabsObject = { teams: 0, members: 1, invites: 2 };

const TeamIndex = ({ auth, online, getTeams, organizationStat }) => {
  const [currentTab, setCurrentTab] = useState();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showTeamSlideout, setShowTeamSlideout] = useState(false);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const selectedTeam = useRef();
  const afterInviteMember = useRef();

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";
    return getPath("teamsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const fetchOn = useCallback(() => checkMemberCan({ auth, actions: VIEW_ACTIONS }), [auth]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    resource: "team",
    fetcher: getTeams
  });

  const afterCreateOrUpdateTeam = useCallback(
    (res) => {
      onAdd(res);
    },
    [onAdd]
  );

  const setSelectedTeam = useCallback((team) => {
    selectedTeam.current = team;
  }, []);

  useEffect(() => {
    if (
      showTeamSlideout &&
      !checkMemberCan({
        auth,
        actions: EDIT_ACTIONS,
        record: selectedTeam.current
      })
    ) {
      setShowTeamSlideout(false);
      setSelectedTeam(undefined);
    }
  }, [auth, setSelectedTeam, showTeamSlideout]);

  const setAfterInviteMember = useCallback((fn) => {
    afterInviteMember.current = fn;
  }, []);

  const triggerEditTeam = useCallback(
    (team) => {
      if (showTeamSlideout) return;

      setSelectedTeam(team);
      setShowTeamSlideout(true);
    },
    [setSelectedTeam, showTeamSlideout]
  );

  const triggerCreateTeam = useCallback(() => {
    if (showTeamSlideout) return;

    setSelectedTeam(undefined);
    setShowTeamSlideout(true);
  }, [setSelectedTeam, showTeamSlideout]);

  const closeTeamSlideout = useCallback(() => {
    setSelectedTeam(undefined);
    setShowTeamSlideout(false);
  }, [setSelectedTeam]);

  useEffect(() => {
    if (currentTab !== "teams") {
      setSelectedTeam(undefined);
    }
    if (currentTab !== "invites") setAfterInviteMember(undefined);
  }, [currentTab, setSelectedTeam, setAfterInviteMember]);

  const handleInviteModal = useCallback(() => {
    setShowInviteModal(!showInviteModal);
  }, [showInviteModal]);

  const renderInviteNewMembersModal = useCallback(() => {
    return (
      <DistroModal open={showInviteModal} closeModal={handleInviteModal} modalClass="invite-team-modal relay-modal">
        <InviteNewMembersModal
          auth={auth}
          online={online}
          onCloseModal={handleInviteModal}
          afterInviteMember={afterInviteMember.current}
        />
      </DistroModal>
    );
  }, [auth, online, showInviteModal, handleInviteModal]);

  const renderTeamSlideOut = useCallback(() => {
    return (
      <LocalSlideOut open={showTeamSlideout} extraClasses={["slideout", "settings-slideout", "create-team"]}>
        <TeamSlideout
          auth={auth}
          online={online}
          team={selectedTeam.current}
          closeSlideout={closeTeamSlideout}
          organizationStat={organizationStat}
          afterCreateOrUpdateTeam={afterCreateOrUpdateTeam}
        />
      </LocalSlideOut>
    );
  }, [showTeamSlideout, auth, afterCreateOrUpdateTeam, online, closeTeamSlideout, organizationStat]);

  const tableHeight = headerHeight + tabsHeight;

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Teams</a>,
        panel: (
          <div className="table-wrapper">
            <TeamsList
              data={data}
              auth={auth}
              online={online}
              onDelete={onDelete}
              loadMore={loadMore}
              tableHeight={tableHeight}
              isLoadingMore={isLoadingMore}
              isReachingEnd={isReachingEnd}
              triggerEditTeam={triggerEditTeam}
              organizationStat={organizationStat}
              handleInviteModal={handleInviteModal}
            />
          </div>
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Members</a>,
        panel: (
          <div className="table-wrapper">
            <MembersList auth={auth} online={online} tableHeight={tableHeight} handleInviteModal={handleInviteModal} />
          </div>
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Pending invitations</a>,
        panel: (
          <div className="table-wrapper">
            <PendingInvites
              auth={auth}
              online={online}
              tableHeight={tableHeight}
              handleInviteModal={handleInviteModal}
              setAfterInviteMember={setAfterInviteMember}
            />
          </div>
        )
      }
    ];
  }, [
    data,
    auth,
    online,
    onDelete,
    loadMore,
    tableHeight,
    isLoadingMore,
    isReachingEnd,
    triggerEditTeam,
    organizationStat,
    handleInviteModal,
    setAfterInviteMember
  ]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <>
      {renderTeamSlideOut()}
      {renderInviteNewMembersModal()}
      <section className="dashboard-wrapper">
        <TeamsHeader
          auth={auth}
          online={online}
          triggerCreateTeam={triggerCreateTeam}
          handleInviteModal={handleInviteModal}
        />
        <section className="dashboard-body">
          <DistroTabs
            tabs={tabs}
            pathName="teamsPath"
            tabsObject={tabsObject}
            onTabSelect={onTabSelect}
            selectedTabClassName="active"
            tabClassName="custom-tab-item"
            tabListClassName="custom-tabs"
            tabsClassName="tab-content-wrapper is-opened"
            tabListWrapperClassName="custom-tab-container bt-space custom-tabs top-sp"
          />
        </section>
      </section>
    </>
  );
};

TeamIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  getTeams: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTeams })(TeamIndex);
