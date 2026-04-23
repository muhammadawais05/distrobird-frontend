import { useMemo } from "react";
import pluralize from "pluralize";
import PropTypes from "prop-types";

import { titleize } from "../../../lib/object";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import { getVocabPathName } from "../../../lib/resourceUtil/organization";

const CallParticipants = ({ auth, currentCallData }) => {
  const members = Object.values(currentCallData.members || {});

  const caller = () => {
    return (
      <div className="dropdown-item team-member-link-block has-btn">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              {getImageOrIcon(
                {
                  colorCode: currentCallData.person.attributes.color_code,
                  initial: currentCallData.person.attributes.full_name?.[0],
                  imageUrl: currentCallData.clearbit_data?.attributes?.email_data?.avatar
                },
                "avatar",
                "avatar-placeholder avatar"
              )}
            </div>
            <div className="level-item agent-name">
              {`${
                currentCallData.person.attributes.full_name ||
                currentCallData.phone_number.national_format ||
                currentCallData.phone_number.phone_number
              } (${titleize(pluralize.singular(getVocabPathName(auth, "contacts")))})`}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const membersCount = useMemo(() => {
    return members.length + 1;
  }, [members]);

  return (
    <div>
      <div className="dropdown-menu assign-conversation for-call-participants is-dark is-opened">
        <div className="dropdown-content">
          <div className="dropdown-menu-body">
            <div className="dropdown-list-container">
              <div className="dropdown-menu-background">
                <div className="dropdown-menu-generic-header-container">
                  <h6 className="dropdown-menu-generic-header">{pluralize("Participant", membersCount, true)}</h6>
                </div>
                <div className="dropdown-menu-script-inner">
                  {caller()}
                  {members.map((member) => {
                    if (!member.member_id) return null;

                    return (
                      <div key={member.member_id} className="dropdown-item team-member-link-block">
                        <div className="level">
                          <div className="level-left">
                            <div className="level-item">
                              {getImageOrIcon(
                                {
                                  initial: member.name[0],
                                  imageUrl: member.picture,
                                  colorCode: member.color_code
                                },
                                "avatar",
                                "avatar-placeholder avatar"
                              )}
                            </div>
                            <div className="level-item agent-name">{`${member.name}${
                              `${member.member_id}` === `${auth.member.id}` ? " (You) " : ""
                            }`}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

CallParticipants.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default CallParticipants;
