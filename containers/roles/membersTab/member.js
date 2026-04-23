import Link from "next/link";
import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import getPath from "../../../config/url";
import UnassignModal from "./unassignModal";
import Image from "../../../components/image";
import DistroModal from "../../../components/modal";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import deleteCommentRedImage from "../../../public/images/delete-comment-red.svg";

const Member = ({ auth, role, member, online, mutateDataResource }) => {
  const [showUnassignModal, setshowUnassignModal] = useState(false);

  const toggleUnassign = useCallback(() => {
    setshowUnassignModal(!showUnassignModal);
  }, [showUnassignModal]);

  const renderUnassignModal = useCallback(() => {
    return (
      <DistroModal
        open={showUnassignModal}
        closeModal={() => toggleUnassign}
        modalClass="create-group-modal relay-modal"
      >
        <UnassignModal
          auth={auth}
          role={role}
          online={online}
          member={member}
          onCloseModal={toggleUnassign}
          removeMember={() => {
            mutateDataResource("role", role.id, {
              ...role.attributes,
              members_count: role.attributes.members_count - 1
            });
            mutateDataResource("member", member.id);
          }}
        />
      </DistroModal>
    );
  }, [role, auth, member, online, toggleUnassign, showUnassignModal, mutateDataResource]);

  const canDelete = !(auth.member.attributes.is_admin && auth.member.attributes.id === parseInt(member.id, 10));

  return (
    <>
      {renderUnassignModal()}
      <div className="role-content-item-link">
        <div>
          <div className="role-avatar-container">
            {getImageOrIcon(
              {
                initial: member.attributes.name[0],
                colorCode: member.attributes.color_code,
                imageUrl: member.attributes.profile_picture_thumbnail
              },
              "",
              "list-accordion-avatar"
            )}
            <div className="list-accordion-info">
              <Link
                {...getPath("showMemberPath", {
                  id: member.id,
                  organization_id: auth.organization.attributes.slug
                })}
              >
                <a>
                  <h6>{member.attributes.name}</h6>
                </a>
              </Link>
            </div>
          </div>
        </div>
        {canDelete && (
          <button type="button" onClick={toggleUnassign} className="del-btn disabled">
            <Image alt="click here" className="role-del" src={deleteCommentRedImage} />
          </button>
        )}
      </div>
    </>
  );
};

Member.propTypes = {
  online: PropTypes.bool.isRequired,
  mutateDataResource: PropTypes.func.isRequired,
  role: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  member: PropTypes.instanceOf(Object).isRequired
};

export default Member;
