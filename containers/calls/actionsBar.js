import PropTypes from "prop-types";

import {
  USE_DNC,
  CREATE_DNCS,
  USE_BLOCKLIST,
  EDIT_SEQUENCES,
  ADD_OR_REMOVE_PEOPLE_FROM_GROUP
} from "../../config/ability/constants";
import { checkMemberCan } from "../common/can/member";

const dncActions = [CREATE_DNCS];
const dncLicenseActions = [USE_DNC];
const sequenceActions = [EDIT_SEQUENCES];
const blockListLicenseActions = [USE_BLOCKLIST];
const groupActions = [ADD_OR_REMOVE_PEOPLE_FROM_GROUP];

const CallsActionsBar = ({
  auth,
  selectedCount,
  conferenceCount,
  triggerAddToDncs,
  triggerBlockContacts,
  toggleShowCreateTaskModal,
  toggleShowAddToGroupsModal,
  toggleShowAddToSequencesModal
}) => {
  const licensedToUseBlocklist = checkMemberCan({
    auth,
    actions: blockListLicenseActions
  });
  const canCreateDnc = checkMemberCan({ auth, actions: dncActions });
  const canAddToGroup = checkMemberCan({ auth, actions: groupActions });
  const canEditSequences = checkMemberCan({ auth, actions: sequenceActions });
  const licensedToUseDnc = checkMemberCan({ auth, actions: dncLicenseActions });

  return (
    <section className="actions-bar">
      <div className="actions-bar-bg">
        <div className="level">
          <div className="level-left">
            {canAddToGroup && (
              <div className="level-item">
                <button type="button" onClick={toggleShowAddToGroupsModal} className="button is-link is-rounded">
                  Add to group
                </button>
              </div>
            )}
            {canEditSequences && (
              <div className="level-item">
                <button type="button" onClick={toggleShowAddToSequencesModal} className="button is-outlined is-rounded">
                  Add to sequence
                </button>
              </div>
            )}
            {canCreateDnc && licensedToUseDnc && (
              <div className="level-item">
                <button type="button" onClick={triggerAddToDncs} className="button is-outlined is-rounded">
                  Add to DNC
                </button>
              </div>
            )}
            {canCreateDnc && licensedToUseBlocklist && (
              <div className="level-item">
                <button type="button" onClick={triggerBlockContacts} className="button is-outlined is-rounded">
                  Block
                </button>
              </div>
            )}
            {/* <div className="level-item">
              <button type="button" className="button is-outlined is-rounded">
                Send message
              </button>
            </div> */}
            <div className="level-item">
              <button type="button" onClick={toggleShowCreateTaskModal} className="button is-outlined is-rounded">
                Create task
              </button>
            </div>
            {/* <div className="level-item">
              <button type="button" className="button is-outlined is-rounded">
                Export
              </button>
            </div> */}
            <div className="level-item selection">
              <span>{selectedCount}</span>&nbsp; {`of ${conferenceCount || "..."} selected`}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

CallsActionsBar.defaultProps = {
  conferenceCount: undefined
};

CallsActionsBar.propTypes = {
  conferenceCount: PropTypes.number,
  selectedCount: PropTypes.number.isRequired,
  triggerAddToDncs: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  triggerBlockContacts: PropTypes.func.isRequired,
  toggleShowCreateTaskModal: PropTypes.func.isRequired,
  toggleShowAddToGroupsModal: PropTypes.func.isRequired,
  toggleShowAddToSequencesModal: PropTypes.func.isRequired
};

export default CallsActionsBar;
