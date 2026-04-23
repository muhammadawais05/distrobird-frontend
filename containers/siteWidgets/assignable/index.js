import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useEffect } from "react";

import AssignModal from "./assignModal";
import getModel from "../../../config/modelMap";
import DistroModal from "../../../components/modal";
import { formatTableDate } from "../../../lib/dateUtil";
import { checkMemberCan } from "../../common/can/member";
import Dropdown from "../../../components/dropdowns/dropdown";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import DropdownTrigger from "../../../components/dropdowns/trigger";
import { ASSIGN_OR_UNASSIGN_SITE_WIDGETS } from "../../../config/ability/constants";
import updateSiteWidgetAssignable from "../../../actions/siteWidgets/updateSiteWidgetAssignable";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_SITE_WIDGETS];

const SiteWidgetAssignable = ({ data, auth, online, mutate, updatePrompt, updateSiteWidgetAssignable }) => {
  const assignable = useRef();
  const [openModal, setOpenModal] = useState(false);

  const toggleOpenModal = () => setOpenModal(!openModal);

  const canAssign = checkMemberCan({
    auth,
    actions: ASSIGN_ACTIONS
  });

  useEffect(() => {
    if (!canAssign && openModal) toggleOpenModal();
  }, [canAssign]);

  const siteWidget = Object.values(data?.site_widget || {})[0];

  const unassignWidget = () => {
    updateSiteWidgetAssignable({ id: siteWidget.id }).then((response) => {
      mutate(response);
      updatePrompt({ open: false });
    });
  };

  const triggerUnassign = () => {
    updatePrompt({
      open: true,
      callback: unassignWidget,
      headerText: "Un-assign site widget",
      message: `Unassign ${siteWidget.attributes.name} from ${assignable.current.name}?.`
    });
  };

  if (siteWidget) {
    const {
      attributes: { assignable_type, assignable_id }
    } = siteWidget;
    if (assignable_type === getModel("team")) {
      assignable.current = {};
      const team = data.team[assignable_id];
      assignable.current.name = team.attributes.name;
      assignable.current.default = team.attributes.default;
    } else if (assignable_type === getModel("member")) {
      assignable.current = {};
      const member = data.member[assignable_id];
      assignable.current.name = member.attributes.name;
      assignable.current.colorCode = member.attributes.color_code;
      assignable.current.imageUrl = member.attributes.profile_picture_thumbnail;
    } else {
      assignable.current = undefined;
    }
  }

  const afterAssign = (response) => {
    mutate(response);
  };

  const renderAssignModal = () => {
    return (
      <DistroModal open={openModal} closeModal={toggleOpenModal} modalClass="assign-number-modal relay-modal">
        <AssignModal
          auth={auth}
          online={online}
          siteWidget={siteWidget}
          afterAssign={afterAssign}
          closeModal={toggleOpenModal}
        />
      </DistroModal>
    );
  };

  return (
    <>
      {renderAssignModal()}
      <div className="settings-block">
        <div className="settings-block-header input-group">
          <h6 className="header-text">
            <b>SMS chat</b>
          </h6>
          <div className="right is-flex">
            {canAssign && (
              <button className="button is-link" onClick={toggleOpenModal}>
                {`${assignable.current ? "Re-assign" : "Assign"} widget`}
              </button>
            )}
          </div>
        </div>
        <div className="settings-block-body input-group">
          <div className="settings-group">
            <div className="body-content">
              <div className="table-options-wrapper">
                <div className="table-options-group level has-text">
                  <div className="level-left filters-section delete-contacts has-text">
                    <div className="level-item">
                      <p className="filter-text">
                        Assign a team or team member whose number all new messages will be routed to
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="table-wrapper">
                <div className="table no-checkboxes is-fullwidth">
                  {siteWidget ? (
                    <>
                      <div className="table-header">
                        <div className="table-row">
                          <div className="table-cell">Assigned to</div>
                          <div className="table-cell">Date assigned</div>
                          <div className="table-cell">Actions</div>
                        </div>
                      </div>
                      <div className="table-body">
                        <div className="table-row">
                          <div className="table-cell">
                            <div className="table-contact-group">
                              {assignable.current.colorCode &&
                                getImageOrIcon({
                                  initial: assignable.current.name[0],
                                  imageUrl: assignable.current.imageUrl,
                                  colorCode: assignable.current.colorCode
                                })}
                              <a className="table-contact-name">{assignable.current.name}</a>
                            </div>
                          </div>
                          <div className="table-cell">{formatTableDate(siteWidget.attributes.assigned_at)}</div>
                          <div className="table-cell">
                            {!assignable.current.default && canAssign && (
                              <div className="dropdown">
                                <Dropdown
                                  Trigger={({ onClick }) => <DropdownTrigger onClick={onClick} />}
                                  Child={() => (
                                    <div className="dropdown-content">
                                      <a className="dropdown-item" onClick={triggerUnassign}>
                                        Unassign
                                      </a>
                                    </div>
                                  )}
                                  contentWrapperClassName="table-options dropdown-menu is-opened"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

SiteWidgetAssignable.defaultProps = {
  data: undefined
};

SiteWidgetAssignable.propTypes = {
  online: PropTypes.bool.isRequired,
  mutate: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object),
  updatePrompt: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateSiteWidgetAssignable: PropTypes.func.isRequired
};

export default connect(null, { updatePrompt, updateSiteWidgetAssignable })(SiteWidgetAssignable);
