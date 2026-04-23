import Link from "next/link";
import { useState } from "react";
import PropTypes from "prop-types";
import { useSWRConfig } from "swr";
import { connect } from "react-redux";
import { useRouter } from "next/router";

import getPath from "../../../config/url";
import signOut from "../../../actions/auth/signOut";
import { CLEAR_WORSKPACE } from "../../../constants/auth";
import DropdownWrapper from "../animations/dropdownWrapper";
import useAppName from "../../../components/hooks/useAppName";
import StatusDropDown from "../../memberStatuses/memberStatusDropDown";

const UserProfileSettings = ({ auth, online, signOut, indexData, clearRedux, activeStatus }) => {
  const appName = useAppName();

  const status = Object.values(activeStatus.status)[0];

  const router = useRouter();
  const { cache } = useSWRConfig();
  const [showStatuses, setShowStatuses] = useState(false);

  const onSignOutClick = () => {
    if (!online) return;

    if (!auth.signingOut)
      signOut().then(() => {
        cache.clear(); // clear swr cache
        router.push(getPath("homePath").as).then(() => clearRedux());
      });
  };

  return (
    <>
      <DropdownWrapper wrapperClassName="user-options dropdown-menu is-opened">
        <div className="dropdown-content">
          <div className="dropdown-item head">
            <div className="level">
              <div className="level-left">
                <div className="level-item" style={{ marginLeft: 0 }}>
                  <div className="username">
                    <div className="status-indicator" style={{ backgroundColor: status.attributes.color_code }} />{" "}
                    {auth.user?.attributes?.name}
                  </div>
                </div>
              </div>
              <div className="level-right">
                <div className="level-item">
                  <Link
                    {...getPath("showMemberPath", {
                      organization_id: auth.organization.attributes.slug,
                      id: auth.member.id
                    })}
                  >
                    <a className="button is-small is-outlined">Edit profile</a>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <hr className="dropdown-divider" />
          <a className="dropdown-item" onClick={() => setShowStatuses((showStatuses) => !showStatuses)}>
            <div className="level">
              <div className="level-left">
                <div className="level-item">
                  Status{" - "}
                  {status.attributes.name}
                </div>
              </div>
              <div className="level-right">
                <div className="level-item">
                  <i className="fas fa-angle-right"></i>
                </div>
              </div>
            </div>
          </a>
          <Link
            {...getPath("organizationSettingsPath", {
              organization_id: auth.organization.attributes.slug
            })}
          >
            <a className="dropdown-item">Settings</a>
          </Link>
          <Link
            {...getPath("showMemberPath", {
              organization_id: auth.organization.attributes.slug,
              id: auth.member.id
            })}
          >
            <a className="dropdown-item">Your profile</a>
          </Link>
          <Link
            {...getPath("billingPath", {
              organization_id: auth.organization.attributes.slug
            })}
          >
            <a className="dropdown-item">Billing</a>
          </Link>
          <hr className="dropdown-divider" />
          <a
            target="_blank"
            className="dropdown-item"
            rel="noreferrer noopener"
            href="https://distrobirdhelp.zendesk.com/hc/en-us"
          >
            Help center
          </a>
          <a className="dropdown-item">Talk to us</a>
          {/* <a className="dropdown-item">Recommend {`${appName}`}</a> */}
          <a onClick={onSignOutClick} className="dropdown-item">
            {auth.signingOut ? "Logging Out" : "Log out"}
          </a>
        </div>
      </DropdownWrapper>
      {showStatuses && <StatusDropDown online={online} indexData={indexData} setShowStatuses={setShowStatuses} />}
    </>
  );
};

const mapDispatchToProps = (dispatch) => ({
  signOut: () => dispatch(signOut()),
  clearRedux: () => dispatch({ type: CLEAR_WORSKPACE })
});

UserProfileSettings.propTypes = {
  online: PropTypes.bool.isRequired,
  signOut: PropTypes.func.isRequired,
  clearRedux: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  activeStatus: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, mapDispatchToProps)(UserProfileSettings);
