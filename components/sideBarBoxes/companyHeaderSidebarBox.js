import Router from "next/router";
import PropTypes from "prop-types";
import debounce from "lodash/debounce";
import { useState, useCallback } from "react";

import Image from "../image";
import getPath from "../../config/url";
import SuspenseComponent from "../suspense";
import Dropdown from "../dropdowns/dropdown";
import searchImage from "../../public/images/search.svg";
import SidebarWorkspaceList from "./sidebarWorkspaceList";
import ChooseWorkspaceList from "../../containers/auth/chooseWorkspace/list";
import CompanyHeaderSideBarComponent from "../skeletons/sideBar/companyHeaderSideBarComponent";

const WorkspaceDropdown = ({ auth, online, closeDropdown }) => {
  const [inputValue, setInputValue] = useState("");

  const onAddNewWorkspace = () => Router.push(getPath("newWorkspacePath").as);

  const debouncedNameSearch = useCallback(
    debounce((value) => setInputValue(value), 300),
    [setInputValue]
  );

  const handleInputChange = (event) => {
    const value = event.target.value.trim();
    if (value !== inputValue) debouncedNameSearch(value);
  };

  return (
    <div className="dropdown-content">
      <h3>
        Choose workspace
        <div className="close-button" onClick={closeDropdown} />
      </h3>
      <div className="input-group">
        <input type="text" onChange={handleInputChange} placeholder="Search workspaces" className="input-text" />
        <Image src={searchImage} className="w-search-icon" alt="" />
      </div>
      <hr className="workspace-result-divider" />
      <div className="workspace-search-result">
        <ChooseWorkspaceList auth={auth} online={online} query={inputValue} Component={SidebarWorkspaceList} />
        <div className="workspace-search-footer">
          <button type="button" onClick={onAddNewWorkspace} className="button is-rounded is-dark work-space-btn">
            Add work space
          </button>
        </div>
      </div>
    </div>
  );
};

WorkspaceDropdown.propTypes = {
  online: PropTypes.bool.isRequired,
  closeDropdown: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

const CompanyHeaderSidebarBox = ({ auth, online }) => {
  const renderSkeleton = () => <CompanyHeaderSideBarComponent />;

  const renderDropDown = () => (
    <Dropdown
      Trigger={({ onClick }) => {
        return (
          <div onClick={onClick} className="navigator-org-name">
            <span className="org-name">{auth.organization.attributes.name}</span>
            <span className="icon is-small">
              <i className="fas fa-angle-down" aria-hidden="true"></i>
            </span>
          </div>
        );
      }}
      Child={({ closeDropdown }) => <WorkspaceDropdown auth={auth} online={online} closeDropdown={closeDropdown} />}
      contentWrapperClassName="dropdown-menu workspace is-opened"
    />
  );

  return (
    <div className="dropdown sub-sidebar-section head">
      <SuspenseComponent auth={auth} skeleton={renderSkeleton} component={renderDropDown} />
    </div>
  );
};

CompanyHeaderSidebarBox.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CompanyHeaderSidebarBox;
