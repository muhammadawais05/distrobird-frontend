import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import getModel from "../../config/modelMap";
import DistroModal from "../../components/modal";
import CallSettingsSlideout from "./slideout/show";
import { checkMemberCan } from "../common/can/member";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import OrderMembersModal from "../teams/team/orderMembersModal";
import LineSkeleton from "../../components/skeletons/common/line";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import updateRankings from "../../actions/callSettings/updateRankings";
import getCallSettings from "../../actions/callSettings/getCallSettings";
import icons8BuyUpgradeImage from "../../public/images/icons8-buy-upgrade.svg";
import { incomingCallActionsObject } from "../../lib/resourceUtil/callSettings";
import FeatureUpgradeTrigger1 from "../../components/payment/featureUpgradeTrigger1";
import { EDIT_CALL_SETTINGS, EDIT_OUTSIDE_OFFICE_HOURS_CALL_ROUTING } from "../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_CALL_SETTINGS];
const EDIT_OUTSIDE_OFFICE_HOURS_ACTIONS = [EDIT_OUTSIDE_OFFICE_HOURS_CALL_ROUTING];

const CallSettings = ({
  auth,
  online,
  callableId,
  hasLicense,
  callableType,
  updateRankings,
  getCallSettings,
  canViewCallable,
  renderUpgradeTrigger
}) => {
  const currentCallSetting = useRef();
  const callableRankingType = useRef();

  const [showSlideout, setShowSlideout] = useState(false);
  const [showOrderMemberModal, setShowOrderMemberModal] = useState(false);

  const toggleShowSlideout = useCallback(
    (id) => {
      if (showSlideout) {
        setShowSlideout(false);
        currentCallSetting.current = undefined;
      } else {
        currentCallSetting.current = id;
        setShowSlideout(true);
      }
    },
    [showSlideout]
  );

  const toggleShowOrderMemberModal = useCallback(
    (rankingType) => {
      callableRankingType.current = rankingType;
      setShowOrderMemberModal(!showOrderMemberModal);
    },
    [showOrderMemberModal]
  );

  const baseUrl = useMemo(() => {
    if (online && callableId && canViewCallable && auth.organization) {
      return getPath("callSettingsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization, callableId, canViewCallable, online]);

  const params = useMemo(
    () => ({
      callable_id: callableId,
      callable_type: getModel(callableType)
    }),
    [callableId, callableType]
  );

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    params,
    baseUrl,
    fetcher: getCallSettings
  });
  const callSettings = Object.values(data?.call_setting || {});
  const callable = Object.values(data?.team || data?.member || {})[0];

  const canEdit = checkMemberCan({
    auth,
    record: callable,
    actions: EDIT_ACTIONS
  });

  const canEditOutsideOfficeHoursRouting = checkMemberCan({
    auth,
    actions: EDIT_OUTSIDE_OFFICE_HOURS_ACTIONS
  });

  useEffect(() => {
    if ((!canEdit || !hasLicense) && showSlideout) toggleShowSlideout();
  }, [canEdit, hasLicense, showSlideout, toggleShowSlideout]);

  const renderWithinOfficeHourCallSettings = useCallback(() => {
    const callSetting = callSettings.find(({ attributes: { period } }) => period === "within_office_hours");
    return (
      <>
        <h4 className="settings-misc-title">Normal office hours</h4>
        <div className="setting-misc-content-flex">
          <div className="settings-misc-left-item">
            <h5 className="settings-misc-left-header">Handling</h5>
            <SuspenseComponent
              hasData
              auth={auth}
              data={callSetting}
              skeleton={() => <LineSkeleton height={13} width={120} />}
              component={() => (
                <p className="settings-misc-left-value">
                  {incomingCallActionsObject[callSetting.attributes.incoming_call_action].label}
                </p>
              )}
            />
          </div>
          <SuspenseComponent
            hasData
            auth={auth}
            data={callSetting}
            skeleton={() => <LineSkeleton height={30} width={155} />}
            component={() =>
              canEdit ? (
                <button
                  type="button"
                  className="button is-outlined is-rounded upgrade-dropdown"
                  onClick={() => {
                    if (hasLicense) toggleShowSlideout(callSetting.id);
                  }}
                >
                  Edit call settings
                  {!hasLicense ? (
                    <div className="upgrade-container">
                      <Image src={icons8BuyUpgradeImage} alt="" />
                      {renderUpgradeTrigger()}
                    </div>
                  ) : null}
                </button>
              ) : null
            }
          />
        </div>
      </>
    );
  }, [auth, callSettings, canEdit, hasLicense, renderUpgradeTrigger, toggleShowSlideout]);

  const renderOutsideOfficeHoursUpgradeTrigger = useCallback(() => {
    return (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          productKey="voice"
          containerClassName="top"
          featureKey="outside_office_hours_routing"
          permissionKey="outside_office_hours_routing_allowed"
          title="Upgrade to set outside office hours call routing"
        />
      </div>
    );
  }, []);

  const renderOutsideOfficeHourCallSettings = useCallback(() => {
    const callSetting = callSettings.find(({ attributes: { period } }) => period === "outside_office_hours");
    return (
      <>
        <h4 className="settings-misc-title">Outside office hours</h4>
        <div className="setting-misc-content-flex">
          <div className="settings-misc-left-item">
            <h5 className="settings-misc-left-header">Handling</h5>
            <SuspenseComponent
              hasData
              auth={auth}
              data={callSetting}
              skeleton={() => <LineSkeleton height={13} width={120} />}
              component={() =>
                canEdit ? (
                  <p className="settings-misc-left-value">
                    {incomingCallActionsObject[callSetting.attributes.incoming_call_action].label}
                  </p>
                ) : null
              }
            />
          </div>
          <SuspenseComponent
            hasData
            auth={auth}
            data={callSetting}
            skeleton={() => <LineSkeleton height={30} width={155} />}
            component={() =>
              canEdit ? (
                <button
                  type="button"
                  className="button is-outlined is-rounded upgrade-dropdown"
                  onClick={() => {
                    if (canEditOutsideOfficeHoursRouting) toggleShowSlideout(callSetting.id);
                  }}
                >
                  Edit call settings
                  {!canEditOutsideOfficeHoursRouting && renderOutsideOfficeHoursUpgradeTrigger()}
                </button>
              ) : null
            }
          />
        </div>
      </>
    );
  }, [
    auth,
    callSettings,
    canEdit,
    canEditOutsideOfficeHoursRouting,
    renderOutsideOfficeHoursUpgradeTrigger,
    toggleShowSlideout
  ]);

  const renderSlideout = useCallback(() => {
    return (
      <LocalSlideOut open={showSlideout} extraClasses={["settings-slideout create-campaign-slideout"]}>
        <CallSettingsSlideout
          auth={auth}
          online={online}
          afterSaveCallSettings={mutateData}
          callSettingId={currentCallSetting.current}
          closeCallSettingsSlideOut={toggleShowSlideout}
          openOrderingModal={callableType === "team" ? toggleShowOrderMemberModal : undefined}
        />
      </LocalSlideOut>
    );
  }, [auth, online, mutateData, callableType, showSlideout, toggleShowSlideout, toggleShowOrderMemberModal]);

  const renderOrderMembers = useCallback(() => {
    return (
      <DistroModal
        open={showOrderMemberModal}
        closeModal={toggleShowOrderMemberModal}
        modalClass="routing-order-modal relay-modal"
      >
        <OrderMembersModal
          auth={auth}
          online={online}
          teamId={callableId}
          updateAction={updateRankings}
          rankingType={callableRankingType.current}
          closeOrderingModal={toggleShowOrderMemberModal}
        />
      </DistroModal>
    );
  }, [auth, online, callableId, updateRankings, showOrderMemberModal, toggleShowOrderMemberModal]);

  return (
    <>
      {renderSlideout()}
      {renderOrderMembers()}
      <div className="profile-settings-wrapper">
        <div className="settings-tab-container narrow">
          <div className="settings-tab-inner">
            <div className="settings-tab-inner-flex">
              <div>
                <h3 className="settings-tab-title">Call settings</h3>
                <p>Configure inbound calls settings for during &amp; outside office hours</p>
              </div>
            </div>
            <div className="settings-misc-content-container no-scroll">
              {renderWithinOfficeHourCallSettings()}
              <hr />
              {renderOutsideOfficeHourCallSettings()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

CallSettings.defaultProps = {
  callableId: undefined
};

CallSettings.propTypes = {
  callableId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  hasLicense: PropTypes.bool.isRequired,
  updateRankings: PropTypes.func.isRequired,
  callableType: PropTypes.string.isRequired,
  canViewCallable: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  renderUpgradeTrigger: PropTypes.func.isRequired
};

export default connect(null, { getCallSettings, updateRankings })(CallSettings);
