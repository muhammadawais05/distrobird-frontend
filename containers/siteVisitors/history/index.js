import PropTypes from "prop-types";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Table from "./table";
import Header from "./header";
import Report from "./report";
import Slideout from "../slideout";
import ActionBar from "../actionBar";
import getPath from "../../../config/url";
import withCheckboxes from "../../hocs/withCheckboxes";
import { checkMemberCan } from "../../common/can/member";
import { formatMilliSecondTime } from "../../../lib/dateUtil";
import LocalSlideOut from "../../../components/slideOut/localSlideOut";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import { READ_SITE_VISITORS } from "../../../config/ability/constants";
import { getPersonDefaultInfo } from "../../../lib/resourceUtil/people";

const READ_ACTIONS = [READ_SITE_VISITORS];

const FIELDLABELS = [
  "Name",
  "Source",
  "Current Page",
  "Page Time/Duration",
  "# Of Visits",
  "Form Submission",
  "Company",
  "Industry",
  "Revenue",
  "Employee Count",
  "Location"
]; // update indexes in FIELDWITHOVERFLOWINDEXES if this changes

const FIELDVALUES = (name, attributes, lastSiteVisit, companyDetails) => [
  name,
  lastSiteVisit.referrer,
  lastSiteVisit.last_page_viewed,
  formatMilliSecondTime(attributes?.durations_total),
  attributes?.site_visits_count,
  attributes?.form_submissions_count ? "YES" : "NO",
  companyDetails.name || "---",
  companyDetails.industry || "---",
  companyDetails.estimated_annual_revenue || "---",
  companyDetails.employees || "---",
  companyDetails.location || "---"
];

const FILTER_PARAMS = { page: "site_visitors_index" };
const EXTRA_CLASSES = ["profile-details inline-slideout"];

function SiteVisitorsHistory({
  auth,
  online,
  selectAll,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  handleCheckBoxChange
}) {
  const onAdd = useRef();
  const onUpdate = useRef();
  const siteVisitorId = useRef();
  const onClearSwrPages = useRef();

  const [indexData, setIndexData] = useState({});
  const [pageParams, setPageParams] = useState({});
  const [showSlideOut, setShowSlideOut] = useState(false);

  const canView = useMemo(() => checkMemberCan({ auth, actions: READ_ACTIONS }), [auth]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canView) return undefined;

    return getPath("siteVisitorHistoryPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id, canView]);

  const getChannels = useCallback(
    (person) => (person.attributes.default_channel_ids || []).map((cId) => indexData.channel[cId]),
    [indexData.channel]
  );

  const retrieveRowInfo = useCallback(
    (id) => {
      let channelInfo;
      const { attributes } = indexData?.site_visitor[id];
      const person = indexData.person?.[attributes.person_id];
      const lastSiteVisit = indexData.site_visit?.[attributes.last_visit_id]?.attributes;
      const companyDetails = indexData.clearbit_data?.[attributes.clearbit_data_id]?.attributes?.ip_data || {};

      if (person) {
        const channels = getChannels(person);
        const clearbitData = indexData.clearbit_data?.[person.attributes.clearbit_data_id];
        channelInfo = getPersonDefaultInfo(person, channels, clearbitData);
      }
      const name = channelInfo?.name || channelInfo?.email || channelInfo?.phone_number || attributes.name;

      return { name, attributes, channelInfo, lastSiteVisit, companyDetails };
    },
    [getChannels, indexData.person, indexData.site_visit, indexData.site_visitor, indexData.clearbit_data]
  );

  const updateFilters = useCallback(
    ({ params, validFilters }) => {
      if (validFilters) {
        onClearSwrPages.current(baseUrl, params);
        setPageParams(params);
      }
    },
    [baseUrl]
  );

  const closeSlideout = useCallback(() => {
    setShowSlideOut(false);
    siteVisitorId.current = null;
  }, []);

  const setActionCallbacks = useCallback((callbacks) => {
    onAdd.current = callbacks.onAdd;
    onUpdate.current = callbacks.onAdd;
    onClearSwrPages.current = callbacks.clearSwrPages;
  }, []);

  const displaySiteVisitorInfo = useCallback(
    (id) => {
      siteVisitorId.current = id;
      setShowSlideOut(true);
    },
    [setShowSlideOut]
  );

  const csvData = useCallback(
    (checkedItemIds) => {
      let compiledData = "";
      compiledData += `${FIELDLABELS.join(", ")}\n`;

      checkedItemIds.forEach((id) => {
        const { person, attributes, lastSiteVisit, companyDetails } = retrieveRowInfo(id);

        compiledData += `${FIELDVALUES(attributes, person, lastSiteVisit, companyDetails).join(", ")}\n`;
      });

      return compiledData;
    },
    [retrieveRowInfo]
  );

  useEffect(() => {
    if (selectAll && Object.keys(indexData?.site_visitor || {}).length === 0) resetCheckboxes();
  }, [indexData?.site_visitor, selectAll, resetCheckboxes]);

  return (
    <>
      <LocalSlideOut open={showSlideOut} extraClasses={EXTRA_CLASSES}>
        <Slideout
          auth={auth}
          online={online}
          data={indexData}
          getChannels={getChannels}
          onUpdate={onUpdate.current}
          closeSlideout={closeSlideout}
          siteVisitorId={siteVisitorId.current}
        />
      </LocalSlideOut>
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} />
        <section className="dashboard-body">
          <section data-content="1" className="tab-content-wrapper is-opened">
            <section className="table-options-wrapper">
              <div className="table-options-group level">
                <div className="level-left filters-section people">
                  <QueryFilter auth={auth} online={online} params={FILTER_PARAMS} onChange={updateFilters} />
                </div>
              </div>
            </section>
            <Report data={indexData} />
            <Table
              auth={auth}
              online={online}
              baseUrl={baseUrl}
              canView={canView}
              selectAll={selectAll}
              pageParams={pageParams}
              FIELDLABELS={FIELDLABELS}
              FIELDVALUES={FIELDVALUES}
              checkedItems={checkedItems}
              setIndexData={setIndexData}
              retrieveRowInfo={retrieveRowInfo}
              handleSelectAll={handleSelectAll}
              setActionCallbacks={setActionCallbacks}
              handleCheckBoxChange={handleCheckBoxChange}
              displaySiteVisitorInfo={displaySiteVisitorInfo}
            />
            {checkedItems.size > 0 && (
              <ActionBar
                online={online}
                csvData={csvData}
                checkedItems={checkedItems}
                getCheckedIds={getCheckedIds}
                resetCheckboxes={resetCheckboxes}
                totalSize={Object.keys(indexData.site_visitor).length}
              />
            )}
          </section>
        </section>
      </section>
    </>
  );
}

SiteVisitorsHistory.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default withCheckboxes(SiteVisitorsHistory);
