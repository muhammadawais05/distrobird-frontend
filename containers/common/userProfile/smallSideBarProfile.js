import PropTypes from "prop-types";
import { connect } from "react-redux";
import OutsideClickHandler from "react-outside-click-handler";
import { useEffect, useState, useCallback } from "react";

import getPath from "../../../config/url";
import { humanize, stringifyUrlAndParams } from "../../../lib/object";
import UserProfileSettings from "./userProfileSettings";
import SuspenseComponent from "../../../components/suspense";
import AnimationWrapper from "../animations/animationWrapper";
import getStatuses from "../../../actions/statuses/getStatuses";
import { getUserAvatar } from "../../../lib/resourceUtil/members";
import setActiveStatus from "../../../actions/memberStatuses/setActiveStatus";
import getActiveStatus from "../../../actions/memberStatuses/getActiveStatus";
import ProfilePictureSkeleton from "../../../components/skeletons/sideBar/profilePictureSkeleton";

const SmallSideBarProfile = ({
  auth,
  online,
  getStatuses,
  activeStatus,
  getActiveStatus,
  setActiveStatus
}) => {
  const [error, setError] = useState(null);
  const [indexData, setIndexData] = useState();
  const [showProfileSetting, setShowProfileSetting] = useState(false);

  const setActiveStatusData = useCallback(
    (res) => {
      const { status } = res;
      const newActiveStatus = Object.values(status).find(
        (item) => item.attributes.active
      );

      if (newActiveStatus)
        setActiveStatus({
          activeStatus: {
            member_status: res.member_status,
            status: { [newActiveStatus.id]: newActiveStatus }
          }
        });
    },
    [setActiveStatus]
  );

  const fetchStatuses = useCallback(() => {
    if (!auth.organization?.id) return undefined;

    const url = stringifyUrlAndParams(
      getPath("statusesPath", {
        organization_id: auth.organization.id
      }).as,
      { type: "for_member_status" }
    );

    return getStatuses(url)
      .then((res) => {
        setIndexData(res);
        setActiveStatusData(res);
      })
      .catch((err) => {
        setError(err);
      });
  }, [getStatuses, setActiveStatusData, auth.organization?.id]);

  useEffect(() => {
    if (online && showProfileSetting) fetchStatuses();
  }, [fetchStatuses, online, showProfileSetting]);

  const renderSkeleton = () => <ProfilePictureSkeleton />;

  const triggerProfileSetting = () =>
    setShowProfileSetting(!showProfileSetting);

  const buildAvatar = () => (
    <OutsideClickHandler onOutsideClick={() => setShowProfileSetting(false)}>
      <div
        aria-haspopup="true"
        aria-controls="dropdown-menu"
        onClick={triggerProfileSetting}
        className="dropdown-trigger dropdown-trigger"
      >
        {getUserAvatar(auth, activeStatus)}
      </div>
      <AnimationWrapper>
        {indexData && showProfileSetting && (
          <UserProfileSettings
            auth={auth}
            online={online}
            indexData={indexData}
            activeStatus={activeStatus}
          />
        )}
      </AnimationWrapper>
    </OutsideClickHandler>
  );

  useEffect(() => {
    if (!auth.member?.id) return;

    getActiveStatus(auth.member.id)
      .then((res) => {
        setActiveStatus({ activeStatus: res });
      })
      .catch();
  }, [auth.member?.id, getActiveStatus, setActiveStatus]);

  const getDataTip = () => {
    let str = "Profile";
    if (activeStatus) {
      const status = Object.values(activeStatus.status)[0];
      const memberStatus = Object.values(activeStatus.member_status)[0];
      str +=
        memberStatus.attributes.call_status !== "free"
          ? ` - ${humanize(memberStatus.attributes.call_status)}`
          : ` - ${status.attributes.name}`;
    }
    return str;
  };

  getDataTip();

  return (
    <div
      data-tip={getDataTip()}
      className="dropdown is-up nav-icon qtip tip-right"
    >
      <SuspenseComponent
        hasData
        auth={auth}
        data={activeStatus}
        component={buildAvatar}
        skeleton={renderSkeleton}
      />
    </div>
  );
};

const mapStateToProps = ({ memberStatus: { activeStatus } }) => ({
  activeStatus
});

SmallSideBarProfile.defaultProps = {
  activeStatus: undefined
};

SmallSideBarProfile.propTypes = {
  online: PropTypes.bool.isRequired,
  getStatuses: PropTypes.func.isRequired,
  getActiveStatus: PropTypes.func.isRequired,
  setActiveStatus: PropTypes.func.isRequired,
  activeStatus: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(mapStateToProps, {
  getStatuses,
  getActiveStatus,
  setActiveStatus
})(SmallSideBarProfile);
