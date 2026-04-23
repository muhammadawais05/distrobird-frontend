import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useEffect, useCallback } from "react";

import List from "./list";
import Header from "./header";
import DistroTabs from "../../../components/distroTabs";
import destroyTag from "../../../actions/tags/destroyTag";
import updatePrompt from "../../../actions/prompt/updatePrompt";

const PATHNAME = "tagsPath";
const tabsObject = { contacts: 0, conversations: 1, templates: 2 };
const tagsParams = [{ tag_type: "person" }, { tag_type: "message" }, { tag_type: "template" }];

const TagIndex = ({ auth, online, organizationStat }) => {
  const [_currentTab, setCurrentTab] = useState();
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const toggleCreateModal = useCallback(() => {
    setOpenCreateModal((state) => !state);
  }, []);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Contacts</a>,
        panel: (
          <List
            auth={auth}
            online={online}
            params={tagsParams[0]}
            openCreateModal={openCreateModal}
            organizationStat={organizationStat}
            toggleCreateModal={toggleCreateModal}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Conversations</a>,
        panel: (
          <List
            auth={auth}
            online={online}
            params={tagsParams[1]}
            openCreateModal={openCreateModal}
            organizationStat={organizationStat}
            toggleCreateModal={toggleCreateModal}
          />
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Templates</a>,
        panel: (
          <List
            auth={auth}
            online={online}
            params={tagsParams[2]}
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
        <Header auth={auth} title="Tags" online={online} toggleCreateModal={toggleCreateModal} />
        <section className="dashboard-body">
          <section className="table-options-wrapper">
            <div className="table-options-group level has-text">
              <div className="level-left filters-section has-text">
                <div className="level-item">
                  <p className="filter-text">Create & manage all your tags.</p>
                </div>
              </div>
            </div>
          </section>
          <DistroTabs
            tabs={tabs}
            pathName={PATHNAME}
            tabsObject={tabsObject}
            onTabSelect={onTabSelect}
            selectedTabClassName="active"
            tabClassName="custom-tab-item"
            tabListClassName="custom-tabs"
            tabsClassName="tab-content-wrapper is-opened"
            tabListWrapperClassName="custom-tab-container"
          />
        </section>
      </section>
    </>
  );
};

TagIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, destroyTag })(TagIndex);
