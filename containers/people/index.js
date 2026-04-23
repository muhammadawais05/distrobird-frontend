import PropTypes from "prop-types";
import { useState, useEffect, useCallback } from "react";

import Header from "./header";
import PeopleList from "./list";
import DistroModal from "../../components/modal";
import DistroTabs from "../../components/distroTabs";
import PeopleImportModal from "./import/csv/importModal";
import { orgVocab } from "../../lib/resourceUtil/organization";

const tabsObject = { all: 0, mine: 1 };
const HEADER_ACTIONS_NODE_ID = "headerActionsNode";
const ATTR_SELECTOR_NODE_ID = "ATTR_SELECTOR_NODE_ID";

const mineParams = { type: "for_mine" };

const PeopleIndex = ({ auth, online, organizationStat }) => {
  const [currentTab, setCurrentTab] = useState();
  const [openImportModal, setOpenImportModal] = useState(false);

  const onCloseImportModal = useCallback(() => setOpenImportModal(false), []);

  const renderImportModal = () => (
    <DistroModal open={openImportModal} closeModal={onCloseImportModal} modalClass="import-csv-modal relay-modal">
      <PeopleImportModal auth={auth} online={online} onCloseModal={onCloseImportModal} />
    </DistroModal>
  );

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>{`All ${auth.organization ? orgVocab(auth).contacts.toLowerCase() : "..."}`}</a>,
        panel: (
          <PeopleList
            auth={auth}
            online={online}
            organizationStat={organizationStat}
            attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
            headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Mine</a>,
        panel: (
          <PeopleList
            auth={auth}
            online={online}
            params={mineParams}
            organizationStat={organizationStat}
            attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
            headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      }
    ];
  }, [auth, online, organizationStat]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <>
      {renderImportModal()}
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} actionsNodeId={HEADER_ACTIONS_NODE_ID} />
        <DistroTabs
          tabs={tabs}
          pathName="peoplePath"
          tabsObject={tabsObject}
          onTabSelect={onTabSelect}
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabListClassName="custom-tabs"
          // tabsClassName="dashboard-body"
          tabsClassName="tab-content-wrapper is-opened"
          postTabListNodeId={ATTR_SELECTOR_NODE_ID}
          tabListWrapperClassName="custom-tab-container top-sp"
        />
      </section>
    </>
  );
};

PeopleIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default PeopleIndex;
