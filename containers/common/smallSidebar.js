import Link from "next/link";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useMemo, useCallback } from "react";

import Navigator from "./navigator";
import getPath from "../../config/url";
import Image from "../../components/image";
import SuspenseComponent from "../../components/suspense";
import logoSmImage from "../../public/images/logo-sm.svg";
// import keyboardImage from "../../public/images/keyboard.svg";
import logoSm1Image from "../../public/images/logo-sm-1.svg";
import useMouseTrap from "../../components/hooks/useMouseTrap";
import SmallSideBarProfile from "./userProfile/smallSideBarProfile";
import BrandSkeleton from "../../components/skeletons/sideBar/brandSkeleton";
import NavigatorSkeleton from "../../components/skeletons/sideBar/navigatorSkeleton";
import updateNavigatorSlideOut from "../../actions/slideOuts/updateNavigatorSlideOut";
import SetupGuideIconSkeleton from "../../components/skeletons/sideBar/setupGuideIconSkeleton";

const mouseTrapKeys = ["m+n"];

const SmallSidebar = ({ auth, online, showNavigatorSlideout }) => {
  const dispatch = useDispatch();

  const setupGuidePath = useMemo(() => {
    if (auth.organization) {
      return getPath("setupGuidePath", { organization_id: auth.organization.attributes.slug }).as;
    }
    return "";
  }, [auth.organization]);

  const showNavigator = useCallback(
    () =>
      dispatch(
        updateNavigatorSlideOut({
          showSlideOut: !showNavigatorSlideout,
          className: "navigator-menu is-opened",
          children: !showNavigatorSlideout ? <Navigator /> : undefined
        })
      ),
    [showNavigatorSlideout, dispatch]
  );

  useMouseTrap({ trigger: mouseTrapKeys, callback: showNavigator });

  const renderBrandSkeleton = useCallback(() => <BrandSkeleton />, []);

  const renderNavigatorSkeleton = useCallback(() => <NavigatorSkeleton />, []);

  const renderCompanyLogo = useCallback(
    () => (
      <div className="company-logo">
        <Image alt="logo" className="logo-img" src={logoSmImage} />
        <Image alt="logo" className="logo-img for-hover" src={logoSm1Image} />
      </div>
    ),
    []
  );

  const renderSetupGuideIcon = useCallback(
    () => (
      <Link passHref href={setupGuidePath}>
        <a className="nav-icon qtip tip-right" data-tip="Setup&nbsp;guide">
          <svg width="25" height="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#737376"
              d="M12.5 3.125C7.33032 3.125 3.125 7.33032 3.125 12.5C3.125 17.6697 7.33032 21.875 12.5 21.875C17.6697 21.875 21.875 17.6697 21.875 12.5C21.875 7.33032 17.6697 3.125 12.5 3.125ZM12.5 4.6875C16.8244 4.6875 20.3125 8.17562 20.3125 12.5C20.3125 16.8244 16.8244 20.3125 12.5 20.3125C8.17562 20.3125 4.6875 16.8244 4.6875 12.5C4.6875 8.17562 8.17562 4.6875 12.5 4.6875ZM12.5 7.8125C10.7819 7.8125 9.375 9.21938 9.375 10.9375H10.9375C10.9375 10.0647 11.6272 9.375 12.5 9.375C13.3728 9.375 14.0625 10.0647 14.0625 10.9375C14.0625 11.5356 13.678 12.0666 13.1103 12.2559L12.793 12.3535C12.1552 12.5641 11.7188 13.1745 11.7188 13.8428V14.8438H13.2812V13.8428L13.5986 13.7452C14.801 13.3453 15.625 12.204 15.625 10.9375C15.625 9.21938 14.2181 7.8125 12.5 7.8125ZM11.7188 15.625V17.1875H13.2812V15.625H11.7188Z"
            />
          </svg>
        </a>
      </Link>
    ),
    [setupGuidePath]
  );

  const renderSetupGuideIconSkeleton = useCallback(() => <SetupGuideIconSkeleton />, []);

  const navigatorComp = useCallback(
    () => (
      <div className="workspace-menu-wrapper for-add-org nav-icon">
        <div data-tip="Navigation" onClick={showNavigator} className="workspace-menu-trigger qtip tip-right">
          <svg width="25" height="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2.34375 5.46875V7.44085H22.0648V5.46875H2.34375ZM2.34375 11.3851V13.3571H16.6416V12.3711V11.3851H2.34375ZM2.34375 17.3013V19.2734H19.5998V17.3013H2.34375Z"
              fill="#737376"
            />
          </svg>
        </div>
      </div>
    ),
    [showNavigator]
  );

  return (
    <nav className="sm-sidebar">
      <SuspenseComponent auth={auth} component={renderCompanyLogo} skeleton={renderBrandSkeleton} />
      <SuspenseComponent auth={auth} skeleton={renderNavigatorSkeleton} component={navigatorComp} />

      <div className="sm-sidebar-bottom">
        {/* <a
          className="nav-icon qtip tip-right"
          data-tip="Keyboard&nbsp;shortcuts"
        >
          <Image src={keyboardImage} />
        </a> */}
        <SuspenseComponent auth={auth} component={renderSetupGuideIcon} skeleton={renderSetupGuideIconSkeleton} />
        <SmallSideBarProfile auth={auth} online={online} />
      </div>
    </nav>
  );
};

SmallSidebar.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  showNavigatorSlideout: PropTypes.bool.isRequired
};

export default SmallSidebar;
