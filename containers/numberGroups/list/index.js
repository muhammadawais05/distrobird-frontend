import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useEffect, useCallback } from "react";

import Header from "./header";
import GroupsList from "./list";
import DistroTabs from "../../../components/distroTabs";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import destroyNumberGroup from "../../../actions/numberGroups/destroyNumberGroup";

const PATHNAME = "numberGroupsPath";

const tabsObject = { all: 0, "assigned-to-me": 1, "provisioned-by-me": 2 };

const NumberGroupIndex = ({ auth, online, organizationStat }) => {
  const [currentTab, setCurrentTab] = useState();
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const toggleCreateModal = useCallback(() => setOpenCreateModal(!openCreateModal), [openCreateModal]);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>All</a>,
        panel: (
          <GroupsList
            auth={auth}
            online={online}
            openCreateModal={openCreateModal}
            organizationStat={organizationStat}
            toggleCreateModal={toggleCreateModal}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Assigned to me</a>,
        panel: (
          <GroupsList
            auth={auth}
            online={online}
            openCreateModal={openCreateModal}
            organizationStat={organizationStat}
            toggleCreateModal={toggleCreateModal}
            type="for_like_number_group_for_member"
          />
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Provisioned by me</a>,
        panel: (
          <GroupsList
            auth={auth}
            online={online}
            type="for_member"
            openCreateModal={openCreateModal}
            organizationStat={organizationStat}
            toggleCreateModal={toggleCreateModal}
          />
        )
      }
    ];
  }, [auth, online, openCreateModal, organizationStat, toggleCreateModal]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <>
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} toggleCreateModal={toggleCreateModal} />
        <section className="dashboard-body">
          <DistroTabs
            tabs={tabs}
            pathName={PATHNAME}
            tabsObject={tabsObject}
            onTabSelect={onTabSelect}
            selectedTabClassName="active"
            tabListClassName="custom-tabs"
            tabClassName="custom-tab-item"
            tabsClassName="tab-content-wrapper is-opened"
            tabListWrapperClassName="custom-tab-container bt-space top-sp"
          />
        </section>
      </section>
    </>
  );
};

NumberGroupIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, destroyNumberGroup })(NumberGroupIndex);
