import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../components/image";
import caretDownImage from "../../../public/images/caret-down.svg";
import sendEmailImage from "../../../public/images/send-email.svg";
import dialPadIconImage from "../../../public/images/dial-pad-icon.svg";
import deleteCommentRedImage from "../../../public/images/delete-comment-red.svg";

const TeamMember = ({ team, teamMember, triggerRemoveTeamMember }) => {
  const [open, setOpen] = useState(false);

  return (
    <div key={teamMember.value} className={`list-accordion-item${open ? " is-active" : ""}`}>
      <div onClick={() => setOpen(!open)} className="list-accordion-header">
        <div className="list-accordion-header-content">
          <div className="list-accordion-avatar" style={{ backgroundColor: teamMember.color_code }}>
            {teamMember.profile_picture_thumbnail ? (
              <Image src={teamMember.profile_picture_thumbnail} alt="" />
            ) : (
              teamMember.name[0].toUpperCase()
            )}
            {/* <span className="list-avatar-status" /> */}
          </div>
          <div className="list-accordion-info">
            <h6>{teamMember.label}</h6>
            <span>{teamMember.email}</span>
          </div>
          <Image alt="" src={caretDownImage} className="list-accordion-arr-down" />
        </div>
      </div>
      {open && (
        <>
          <hr />
          <div className="list-accordion-body">
            <div className="list-accordion-inner-body">
              <div className="list-accordion-body-info">
                <span>Phone number</span>
                {teamMember.phone_number}
              </div>
              <div className="list-accordion-body-info">
                <span>Role</span>
                {teamMember.role}
              </div>
            </div>
            <div className="list-accordion-action-btns">
              <button type="button" className="btn">
                <Image src={dialPadIconImage} alt="" />
              </button>
              <button type="button" className="btn">
                <Image src={sendEmailImage} alt="" />
              </button>
              {!team?.attributes.default && (
                <button type="button" className="btn" onClick={triggerRemoveTeamMember}>
                  <Image alt="delete" className="del-btn-icon" src={deleteCommentRedImage} />
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

TeamMember.defaultProps = {
  team: undefined
};

TeamMember.propTypes = {
  team: PropTypes.instanceOf(Object),
  triggerRemoveTeamMember: PropTypes.func.isRequired,
  teamMember: PropTypes.instanceOf(Object).isRequired
};

export default TeamMember;
