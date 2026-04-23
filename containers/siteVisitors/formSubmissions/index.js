import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import Report from "./report";
import Slideout from "../slideout";
import ActionBar from "../actionBar";
import Header from "../../common/header";
import getPath from "../../../config/url";
import EmptyState from "../../../components/empty";
import withCheckboxes from "../../hocs/withCheckboxes";
import { checkMemberCan } from "../../common/can/member";
import Checkbox from "../../../components/inputs/checkbox";
import { formatTableDateTime } from "../../../lib/dateUtil";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import { READ_SITE_VISITORS } from "../../../config/ability/constants";
import LocalSlideOut from "../../../components/slideOut/localSlideOut";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import { getImageOrIcon, getPersonDefaultInfo } from "../../../lib/resourceUtil/people";
import { filterBaseHeight, headerHeight, tableRowHeight, statsHeight } from "../../../lib/object";
import getSiteVisitorsWithSubmissions from "../../../actions/siteVisitors/getSiteVisitorsWithSubmissions";

const READ_ACTIONS = [READ_SITE_VISITORS];

const FIELDLABELS = [
  "Name",
  "Email",
  "Form Name",
  "Landing Page",
  "Submission Time",
  "# Of Submissions",
  "Source",
  "Referrer",
  "Keywords",
  "Triggered Rules"
]; // update indexes in FIELDWITHOVERFLOWINDEXES if this changes

const FIELDVALUES = (form, name, email, siteVisit, attributes, formSubmission) => {
  return [
    name,
    email,
    form?.name,
    formSubmission?.page_url,
    formatTableDateTime(formSubmission?.submission_time, "h:mm A DD/MM/YYYY"),
    attributes.form_submissions_count,
    formSubmission?.source || "---",
    siteVisit?.referrer,
    formSubmission?.keywords || "---",
    23
  ];
};

const FIELDWITHOVERFLOWINDEXES = [1, 2, 3, 6]; // attribute indexes with from FIELDLABEL

const extraClasses = ["profile-details"];

const FormSubmissionsIndex = ({
  auth,
  online,
  selectAll,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  handleCheckBoxChange,
  getSiteVisitorsWithSubmissions
}) => {
  const filterBoxRef = useRef();
  const siteVisitorId = useRef();
  const filterParams = useRef({ page: "site_visitors_form_submissions_index" });
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tableRowHeight + statsHeight);

  const [pageParams, setPageParams] = useState({});
  const [showSlideOut, setShowSlideOut] = useState(false);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("siteVisitorFormSubmissionsPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id]);

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={12} />, []);

  const displaySiteVisitorInfo = (id) => {
    siteVisitorId.current = id;
    setShowSlideOut(true);
  };

  const fetchOn = () => {
    if (checkMemberCan({ auth, actions: READ_ACTIONS })) return true;

    throw new Error("cannot view site visitors");
  };

  const { data, onAdd, loadMore, clearSwrPages, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    params: pageParams,
    resource: "site_visitor",
    fetcher: getSiteVisitorsWithSubmissions
  });

  const siteVisitorIds = useMemo(() => {
    return Object.keys(data?.site_visitor || {});
  }, [data?.site_visitor]);

  const groupCounts = useMemo(() => {
    return siteVisitorIds.length ? [siteVisitorIds.length] : [];
  }, [siteVisitorIds.length]);

  const onSelectAll = useCallback((event) => handleSelectAll(event, siteVisitorIds), [handleSelectAll, siteVisitorIds]);

  const renderSiteVisitorHeader = useCallback(
    () => (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onSelectAll} />
          </div>
          {FIELDLABELS.map((fieldLabel) => (
            <div key={fieldLabel} className="table-cell">
              {fieldLabel}
            </div>
          ))}
          <div className="table-cell">ACTIONS</div>
        </div>
      </div>
    ),
    [onSelectAll, selectAll]
  );

  const handleCompCheckBoxChange = useCallback(
    (event) => handleCheckBoxChange(event, siteVisitorIds),
    [siteVisitorIds, handleCheckBoxChange]
  );

  const getChannels = useCallback(
    (person) => (person.attributes.default_channel_ids || []).map((channelId) => data.channel[channelId]),
    [data.channel]
  );

  const retrieveRowInfo = useCallback(
    (id) => {
      let channelInfo;
      const { attributes } = data.site_visitor[id];
      const siteVisit = Object.values(data.site_visit)[0].attributes;
      const person = data?.person?.[attributes.person_id];
      const formSubmission = data.form_submission[attributes.last_form_submission_id]?.attributes;
      const form = data?.form_submission_form?.[formSubmission?.form_submission_form_id]?.attributes;

      if (person) {
        const channels = getChannels(person);
        const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
        channelInfo = getPersonDefaultInfo(person, channels, clearbitData);
      }
      const name = channelInfo?.name || channelInfo?.email || channelInfo?.phone_number || attributes.name;
      const email = channelInfo?.email;

      return {
        form,
        name,
        email,
        siteVisit,
        attributes,
        channelInfo,
        formSubmission
      };
    },
    [data, getChannels]
  );

  const renderSiteVisitorRow = useCallback(
    (index) => {
      const { form, name, email, siteVisit, attributes, channelInfo, formSubmission } = retrieveRowInfo(
        siteVisitorIds[index]
      );

      return (
        <div key={attributes.id} className={`table-row${checkedItems.get(attributes.id) ? " selected" : ""}`}>
          <div className="table-cell">
            <Checkbox
              _index={index}
              name={attributes.id}
              onChange={handleCompCheckBoxChange}
              checked={checkedItems.get(attributes.id) || selectAll}
            />
          </div>

          {FIELDVALUES(form, name, email, siteVisit, attributes, formSubmission).map((fieldValue, i) => (
            <div className="table-cell" key={`${attributes.id}_${fieldValue}_${i}`}>
              {i === 0 ? (
                <div className="table-contact-group" onClick={() => displaySiteVisitorInfo(attributes.id)}>
                  {getImageOrIcon(channelInfo || { initial: name[0] })}
                  <a className="table-contact-name">{fieldValue}</a>
                </div>
              ) : FIELDWITHOVERFLOWINDEXES.includes(i) ? (
                <div className="overflow-item">{fieldValue}</div>
              ) : (
                fieldValue
              )}
            </div>
          ))}

          <div className="table-cell">
            <button
              type="button"
              className="button is-small is-outlined"
              onClick={() => displaySiteVisitorInfo(attributes.id)}
            >
              View Submissions
            </button>
          </div>
        </div>
      );
    },
    [selectAll, checkedItems, siteVisitorIds, retrieveRowInfo, handleCompCheckBoxChange]
  );

  const updateFilters = useCallback(
    ({ params, validFilters }) => {
      if (validFilters) {
        clearSwrPages(baseUrl, params);
        setPageParams(params);
        setFilterHeight(headerHeight + statsHeight + filterBoxRef.current.offsetHeight);
      }
    },
    [baseUrl, clearSwrPages]
  );

  const closeSlideout = useCallback(() => {
    setShowSlideOut(false);
    siteVisitorId.current = null;
  }, []);

  const csvData = useCallback(
    (checkedItemIds) => {
      let compiledData = "";
      compiledData += FIELDLABELS.join(", ") + "\n";

      checkedItemIds.forEach((id) => {
        const { form, person, siteVisit, attributes, formSubmission } = retrieveRowInfo(id);

        compiledData += FIELDVALUES(attributes, person, form, formSubmission, siteVisit).join(", ") + "\n";
      });

      return compiledData;
    },
    [retrieveRowInfo]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="form-submission" />, []);

  return (
    <>
      <LocalSlideOut open={showSlideOut} extraClasses={extraClasses}>
        <Slideout
          data={data}
          auth={auth}
          online={online}
          onUpdate={onAdd}
          getChannels={getChannels}
          closeSlideout={closeSlideout}
          siteVisitorId={siteVisitorId.current}
        />
      </LocalSlideOut>
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} title="Form Submissions" />
        <section className="dashboard-body">
          <section data-content="1" className="tab-content-wrapper is-opened">
            <section className="table-options-wrapper" ref={filterBoxRef}>
              <div className="table-options-group level">
                <div className="level-left filters-section people">
                  <QueryFilter auth={auth} online={online} onChange={updateFilters} params={filterParams.current} />
                </div>
              </div>
            </section>

            <Report data={data} auth={auth} />

            <div className="table-wrapper">
              <div
                style={{ height: `calc(100vh - ${filterHeight}px)` }}
                className="dnc table is-fullwidth is-hoverable fixed-width"
              >
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    skeleton={renderSkeleton}
                    groupCounts={groupCounts}
                    contentIds={siteVisitorIds}
                    isReachingEnd={isReachingEnd}
                    fixedItemHeight={tableRowHeight}
                    noContentRenderer={renderEmptyState}
                    groupContent={renderSiteVisitorHeader}
                    renderContentRow={renderSiteVisitorRow}
                  />
                  {checkedItems.size > 0 && (
                    <ActionBar
                      online={online}
                      csvData={csvData}
                      checkedItems={checkedItems}
                      getCheckedIds={getCheckedIds}
                      totalSize={siteVisitorIds.length}
                      resetCheckboxes={resetCheckboxes}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        </section>
      </section>
    </>
  );
};

FormSubmissionsIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  getSiteVisitorsWithSubmissions: PropTypes.func.isRequired
};

export default withCheckboxes(connect(null, { getSiteVisitorsWithSubmissions })(FormSubmissionsIndex));
