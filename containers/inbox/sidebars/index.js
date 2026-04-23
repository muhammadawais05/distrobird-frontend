import PropTypes from "prop-types";
import { connect } from "react-redux";

import TeamsSidebar from "./teams";
import MemberSidebar from "./member";
import CompanyHeaderSidebarBox from "../../../components/sideBarBoxes/companyHeaderSidebarBox";

const Sidebars = ({ auth, teams, online, inboxes, openSlideout, selectedInbox }) => {
  return openSlideout ? null : (
    <nav className="sub-sidebar">
      <CompanyHeaderSidebarBox auth={auth} online={online} />
      <div className="menu-links-wrapper">
        <MemberSidebar auth={auth} online={online} inboxes={inboxes} selectedInbox={selectedInbox} />
        <TeamsSidebar auth={auth} teams={teams} online={online} inboxes={inboxes} selectedInbox={selectedInbox} />
        {/* <div className=" sub-sidebar-section">
              <ul className="sub-sidebar-menu">
                <li className="sidebar-menu-head">
                  <span className="menu-title">Campaign Inbox</span>{" "}
                  <i className="fas fa-angle-down" aria-hidden="true"></i>
                </li>
                <li className="sidebar-menu-item">
                  <div className="inbox-label label-seven"></div>
                  <a href="#">
                    <span className="link-text">Lagos Marathon Campaign</span>{" "}
                    <span className="link-count">45</span>
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <div className="inbox-label label-eight"></div>
                  <a href="#">
                    <span className="link-text">Marketing Team Campaigns</span>{" "}
                    <span className="link-count">120</span>
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <div className="inbox-label label-two"></div>
                  <a href="#">
                    <span className="link-text">GOTV Campaigns</span>{" "}
                    <span className="link-count">--</span>
                  </a>
                </li>
                <a href="" className="sidebar-menu-more">
                  + 6 More
                </a>
              </ul>
              <hr />
            </div> */}
        <div className="sub-sidebar-section">
          <ul className="sub-sidebar-menu">
            <li className="sidebar-menu-item">
              <a>Inbox guide</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

Sidebars.defaultProps = {
  selectedInbox: undefined
};

Sidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  openSlideout: PropTypes.bool.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  teams: PropTypes.instanceOf(Object).isRequired,
  inboxes: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ inboxes: { teams } }) => ({ teams });

export default connect(mapStateToProps)(Sidebars);
