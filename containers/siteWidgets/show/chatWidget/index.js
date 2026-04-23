import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useEffect, useCallback } from "react";

import Image from "../../../../components/image";
import getModel from "../../../../config/modelMap";
import AssignModal from "../../assignable/assignModal";
import DistroModal from "../../../../components/modal";
import { formatTableDate } from "../../../../lib/dateUtil";
import { checkMemberCan } from "../../../common/can/member";
import { dispatchOtherReplay } from "../../../../lib/object";
import SuspenseComponent from "../../../../components/suspense";
import generalNotification from "../../../../lib/notifications/general";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import icons8BuyUpgradeImage from "../../../../public/images/icons8-buy-upgrade.svg";
import ChatWidgetTab from "../../../../components/skeletons/siteWidgets/chatWidgetTab";
import FeatureUpgradeTrigger1 from "../../../../components/payment/featureUpgradeTrigger1";
import updateSiteWidgetStatus from "../../../../actions/siteWidgets/updateSiteWidgetStatus";
import { ASSIGN_OR_UNASSIGN_SITE_WIDGETS, ENABLE_CALL_WIDGET } from "../../../../config/ability/constants";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_SITE_WIDGETS];

const ChatWidget = ({ data, auth, online, mutate, openToastr, updateSiteWidgetStatus }) => {
  const [updating, setUpdating] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const toggleOpenModal = useCallback(() => setOpenModal(!openModal), [openModal]);

  const canAssign = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: ASSIGN_ACTIONS
      }),
    [auth]
  );

  const hasCallLicense = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: [ENABLE_CALL_WIDGET]
      }),
    [auth]
  );

  const siteWidget = Object.values(data?.site_widget || {})[0];

  useEffect(() => {
    if (!canAssign && openModal) toggleOpenModal();
  }, [canAssign, openModal, toggleOpenModal]);

  const assignable = useMemo(() => {
    if (siteWidget) {
      const {
        attributes: { assignable_id: assignableId, assignable_type: assignableType }
      } = siteWidget;

      if (assignableType === getModel("team")) {
        const team = data.team[assignableId];
        return {
          name: team.attributes.name,
          default: team.attributes.default
        };
      }
      if (assignableType === getModel("member")) {
        const member = data.member[assignableId];
        return {
          name: member.attributes.name,
          colorCode: member.attributes.color_code,
          imageUrl: member.attributes.profile_picture_thumbnail
        };
      }
    }

    return undefined;
  }, [data, siteWidget]);

  const isEnabled = useCallback((enabled) => (enabled ? "Disable" : "Enable"), []);

  const afterAssign = useCallback(
    (response) => {
      mutate(response);
    },
    [mutate]
  );

  const updateStatus = useCallback(
    (params, notificationText) => {
      setUpdating(true);

      dispatchOtherReplay(updateStatus, params);

      updateSiteWidgetStatus(params)
        .then((response) => {
          mutate(response);
          openToastr(
            generalNotification({
              notificationText,
              resource: "site-widgets"
            })
          );
        })
        .finally(() => setUpdating(false));
    },
    [mutate, openToastr, updateSiteWidgetStatus]
  );

  const changeSmsWidgetStatus = useCallback(() => {
    const {
      attributes: { id, in_app_messaging_enabled: smsWidgetEnabled }
    } = siteWidget;

    const params = {
      id,
      in_app_messaging_enabled: !smsWidgetEnabled
    };
    const notificationText = `Sms Wigdet has been ${smsWidgetEnabled ? "disabled" : "enabled"}`;
    updateStatus(params, notificationText);
  }, [siteWidget, updateStatus]);

  const changeCallWidgetStatus = useCallback(() => {
    const {
      attributes: { id, call_widget_enabled: callWidgetEnabled }
    } = siteWidget;

    const params = {
      id,
      call_widget_enabled: !callWidgetEnabled
    };
    const notificationText = `Call Wigdet has been ${callWidgetEnabled ? "disabled" : "enabled"}`;
    updateStatus(params, notificationText);
  }, [siteWidget, updateStatus]);

  const renderAssignModal = useCallback(() => {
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
  }, [afterAssign, auth, online, openModal, siteWidget, toggleOpenModal]);

  const renderChatWidget = () => (
    <div className="team-settings-wrapper">
      <div className="settings-form-container">
        <div className="settings-form-inner settings-form-inner-wider">
          <div className="table-options-wrapper">
            <div className="table-options-group level has-text">
              <div className="level-left filters-section has-text">
                <div className="level-item">
                  <p className="filter-text">
                    Assign a team member whose number all new messages &amp; call will be routed to
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="filter-text" />
          <br />
          <div className="widget-assign-card">
            <div className="widget-assign-head-info">
              <div className="avatar-container">
                <span>
                  {assignable.imageUrl ? (
                    <Image className="avatar" src={data.imageUrl} alt="" />
                  ) : (
                    <span>{assignable.name[0]}</span>
                  )}
                </span>
              </div>
              <div className="widget-flex-container-item">
                <b>{assignable.name}</b>
                <div>
                  <span className="text-muted">
                    Date assigned: {formatTableDate(siteWidget?.attributes?.assigned_at)}
                  </span>
                </div>
                <button onClick={toggleOpenModal} type="button" className="button is-outlined is-rounded positioned">
                  <b>Reassign widget</b>
                </button>
                <div />
              </div>
            </div>
            <hr className="settings-widget-divider" />
            <div className="settings-toggle-wrapper">
              <div className="toggle-block is-marginless">
                <CheckboxSlider
                  className="check"
                  disabled={updating}
                  onChange={changeSmsWidgetStatus}
                  checked={siteWidget?.attributes?.in_app_messaging_enabled}
                />
                <label htmlFor="widget-SMS" className="toggle-text">
                  &nbsp;
                  <span>
                    <b>{isEnabled(siteWidget?.attributes?.in_app_messaging_enabled)} SMS</b>
                  </span>
                </label>
              </div>
              <div className="toggle-block is-marginless">
                <CheckboxSlider
                  className="check"
                  onChange={changeCallWidgetStatus}
                  disabled={updating || !hasCallLicense}
                  checked={siteWidget?.attributes?.call_widget_enabled}
                />
                <label htmlFor="widget-call" className="toggle-text upgrade-dropdown">
                  &nbsp;
                  <span>
                    <b>{isEnabled(siteWidget?.attributes?.call_widget_enabled)} Calls</b>
                  </span>
                  {!hasCallLicense && (
                    <div className="upgrade-container">
                      <Image alt="" src={icons8BuyUpgradeImage} />
                      <FeatureUpgradeTrigger1
                        permissionValue
                        containerClassName="top"
                        featureKey="call_widgets"
                        permissionKey="call_widget_allowed"
                        title="Upgrade to get call widget feature"
                      />
                    </div>
                  )}
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSkeleton = useCallback(() => <ChatWidgetTab />, []);

  return (
    <>
      {renderAssignModal()}
      <SuspenseComponent hasData auth={auth} data={assignable} skeleton={renderSkeleton} component={renderChatWidget} />
    </>
  );
};

ChatWidget.propTypes = {
  online: PropTypes.bool.isRequired,
  mutate: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateSiteWidgetStatus: PropTypes.func.isRequired
};

export default connect(null, { openToastr, updateSiteWidgetStatus })(ChatWidget);
