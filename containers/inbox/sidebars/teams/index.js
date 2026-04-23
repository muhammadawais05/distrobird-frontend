import PropTypes from "prop-types";
import {
  Accordion,
  AccordionItem,
  AccordionItemPanel,
  AccordionItemButton,
  AccordionItemHeading
} from "react-accessible-accordion";
import { useDispatch } from "react-redux";
import { useEffect, useState, useMemo } from "react";

import Team from "./team";
import getPath from "../../../../config/url";
import getTeams from "../../../../actions/teams/getTeams";
import { stringifyUrlAndParams } from "../../../../lib/object";
import { updateTeams } from "../../../../reducers/inbox/inboxesReducer";
import LineSkeleton from "../../../../components/skeletons/inbox/sidebar";

const Teams = ({ auth, teams, online, inboxes, selectedInbox }) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!online || !auth.organization?.id) return;

    const path = getPath("teamsPath", { organization_id: auth.organization.id }).as;

    const url = stringifyUrlAndParams(path, {
      per_page: "all",
      member_id: auth.member.id,
      type: "for_inbox_member_teams"
    });

    dispatch(getTeams(url))
      .then((response) => {
        if (response.team) dispatch(updateTeams(response.team));
      })
      .catch()
      .finally(() => setLoading(false));
  }, [online, auth.organization?.id, auth.member?.id, dispatch]);

  const teamsAry = useMemo(() => {
    return Object.values(teams).map((team) => (
      <Team
        team={team}
        auth={auth}
        key={team.id}
        online={online}
        selectedInbox={selectedInbox}
        sources={inboxes[`team-${team.id}`]}
      />
    ));
  }, [auth, inboxes, online, selectedInbox, teams]);

  return (
    <div className="sub-sidebar-section">
      <ul className="sub-sidebar-menu">
        <Accordion allowZeroExpanded allowMultipleExpanded preExpanded={["team-inbox"]}>
          <AccordionItem uuid="team-inbox">
            <AccordionItemHeading>
              <AccordionItemButton>
                <li className="sidebar-menu-head collapsible">
                  <span className="menu-title">Team Inbox</span> <i className="fas fa-angle-down" aria-hidden="true" />
                </li>
              </AccordionItemButton>
            </AccordionItemHeading>
            <AccordionItemPanel>
              {loading ? <LineSkeleton rows={4} width={130} height={14} /> : teamsAry}
            </AccordionItemPanel>
          </AccordionItem>
        </Accordion>
      </ul>
      <hr />
    </div>
  );
};

Teams.defaultProps = {
  selectedInbox: undefined
};

Teams.propTypes = {
  online: PropTypes.bool.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  teams: PropTypes.instanceOf(Object).isRequired,
  inboxes: PropTypes.instanceOf(Object).isRequired
};

export default Teams;
