import PropTypes from "prop-types";
import { withRouter } from "next/router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../config/url";
import { doNothing, routeToFragment, getFragmentsFromPath } from "../lib/object";

const DistroTabs = ({
  tabs,
  router,
  pathName,
  parsedHref,
  tabsObject,
  onTabSelect,
  tabClassName,
  tabsClassName,
  tabListClassName,
  preTabListNodeId,
  setTabIndexSetter,
  postTabListNodeId,
  selectedTabClassName,
  tabListWrapperClassName
}) => {
  const { tab } = getFragmentsFromPath(router.asPath);

  const tabKeys = useMemo(() => Object.keys(tabsObject), [tabsObject]);

  const [selectedIndex, setSelectedIndex] = useState();

  const onSelect = useCallback(
    (idx) => {
      const { href } = getPath(pathName);
      routeToFragment(
        href,
        {
          tab: tabKeys[idx]
        },
        parsedHref
      );
    },
    [tabKeys, pathName, parsedHref]
  );

  useEffect(() => {
    setTabIndexSetter?.(onSelect);
  }, [onSelect, setTabIndexSetter]);

  useEffect(() => {
    if (router.query.organization_id) {
      if (tabsObject[tab] === undefined) {
        onSelect(0);
      } else {
        const idx = tabsObject[tab];
        setSelectedIndex(idx);
        onTabSelect(tabKeys[idx]);
      }
    }
  }, [tab, tabKeys, onSelect, tabsObject, onTabSelect, router.query.organization_id]);

  if (selectedIndex === undefined) return <></>;

  return (
    <Tabs onSelect={onSelect} selectedIndex={selectedIndex} selectedTabClassName={selectedTabClassName}>
      <div className={tabListWrapperClassName}>
        {preTabListNodeId ? <div id={preTabListNodeId} /> : null}
        <TabList className={tabListClassName}>
          {tabs.map(({ title, disabled, tabIndex }) => {
            return (
              <Tab key={tabIndex} disabled={disabled} className={tabClassName}>
                {title}
              </Tab>
            );
          })}
        </TabList>
        {postTabListNodeId ? <div id={postTabListNodeId} /> : null}
      </div>
      <div className={tabsClassName}>
        {tabs.map(({ panel, tabIndex }) => {
          return <TabPanel key={tabIndex}>{panel}</TabPanel>;
        })}
      </div>
    </Tabs>
  );
};

DistroTabs.defaultProps = {
  tabClassName: "",
  tabsClassName: "",
  tabListClassName: "",
  preTabListNodeId: "",
  postTabListNodeId: "",
  parsedHref: undefined,
  onTabSelect: doNothing,
  selectedTabClassName: "",
  tabListWrapperClassName: "",
  setTabIndexSetter: undefined
};

DistroTabs.propTypes = {
  onTabSelect: PropTypes.func,
  parsedHref: PropTypes.string,
  tabClassName: PropTypes.string,
  tabsClassName: PropTypes.string,
  setTabIndexSetter: PropTypes.func,
  preTabListNodeId: PropTypes.string,
  tabListClassName: PropTypes.string,
  postTabListNodeId: PropTypes.string,
  pathName: PropTypes.string.isRequired,
  selectedTabClassName: PropTypes.string,
  tabListWrapperClassName: PropTypes.string,
  tabs: PropTypes.instanceOf(Array).isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  tabsObject: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(DistroTabs);
