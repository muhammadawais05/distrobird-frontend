import Router from "next/router";
import PropTypes from "prop-types";
import debounce from "lodash/debounce";
import { useState, useCallback } from "react";

import ChooseWorkspaceList from "./list";
import getPath from "../../../config/url";
import Image from "../../../components/image";
import searchImage from "../../../public/images/search.svg";
import OnboardingWorkspaceList from "./onboardingWorkspaceList";
import OnboardingWrapper from "../../../components/auth/onboardingWrapper";
import onboardingChooseWorkgroupImage from "../../../public/images/onboarding-choose-workgroup.png";

const ChooseWorkspace = ({ auth, online, logoUrl }) => {
  const [inputValue, setInputValue] = useState("");

  const name = auth?.user?.attributes?.name;

  const debouncedNameSearch = useCallback(
    debounce((value) => setInputValue(value), 300),
    [setInputValue]
  );

  const handleInputChange = (event) => {
    const value = event.target.value.trim();
    if (value !== inputValue) debouncedNameSearch(value);
  };

  const onAddNewWorkspace = () => Router.push(getPath("newWorkspacePath").as);

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingWrapperExtraClass="wh-bg"
      onboardingImgClassname="onboarding-main-illustration work-space"
      onboardingImage={onboardingChooseWorkgroupImage}
      renderWelcome={() => (
        <>
          <h5 className="onboarding-main-title">Welcome back, {name ? name.split(" ")[0] : ""}</h5>
          <p className="onboarding-main-sub-title">
            Help each sales &amp; support person on your team produce at the output of 10 reps
          </p>
        </>
      )}
    >
      <div className="onboarding-content-wrapper no-margin">
        <div className="onboarding-content-form-card wide t-padded has-bg">
          <div className="onboarding-content-form-card-inner">
            <h3 className="onboarding-content-form-card-inner">Choose workspace</h3>
            <div className="onboarding-input-group no-bt-space">
              <input
                type="text"
                id="work-space"
                placeholder="Search workspaces"
                onChange={handleInputChange}
                className="onboarding-form-control"
              />
              <span className="search-icon">
                <Image src={searchImage} alt="" />
              </span>
            </div>
          </div>
          <div>
            <div className="onboarding-form-divider full" />
            <div className="onboarding-work-list-container">
              <div className="onboarding-work-inner-wrapper">
                <a onClick={onAddNewWorkspace} className="onboarding-work-add-btn">
                  <div>
                    <span className="onboarding-work-avatar-plus">+</span>
                    <span className="onboarding-work-desc">Add workspace</span>
                  </div>
                </a>
                <ChooseWorkspaceList
                  auth={auth}
                  online={online}
                  query={inputValue}
                  Component={OnboardingWorkspaceList}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </OnboardingWrapper>
  );
};

ChooseWorkspace.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ChooseWorkspace;
