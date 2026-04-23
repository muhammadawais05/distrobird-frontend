import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useMemo, useState, useEffect, useCallback } from "react";

import Header from "./header";
import SiteWidgetRow from "./row";
import getPath from "../../config/url";
import CreateModal from "./createModal";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import { checkMemberCan } from "../common/can/member";
import updatePrompt from "../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../components/swr/withSwrPages";
import generalNotification from "../../lib/notifications/general";
import getSiteWidgets from "../../actions/siteWidgets/getSiteWidgets";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import destroySiteWidget from "../../actions/siteWidgets/destroySiteWidget";
import { dispatchOtherReplay, getFragmentsFromPath } from "../../lib/object";
import { READ_SITE_WIDGETS, CREATE_SITE_WIDGETS } from "../../config/ability/constants";
import SiteWidgetSkeleton from "../../components/skeletons/siteWidgets/siteWidgetSkeleton";
import GroupedTable from "../../components/infiniteLoader/groupedTable";

const READ_ACTIONS = [READ_SITE_WIDGETS];
const CREATE_ACTIONS = [CREATE_SITE_WIDGETS];

const SiteWidgetsIndex = ({ auth, online, router, openToastr, updatePrompt, getSiteWidgets, destroySiteWidget }) => {
  const addSiteWidget = getFragmentsFromPath(router.asPath)["add-site-widget"];

  const [createModalOpen, setCreateModalOpen] = useState(!!addSiteWidget);

  const openCreateModal = useCallback(() => setCreateModalOpen(true), []);
  const closeCreateModal = useCallback(() => setCreateModalOpen(false), []);

  useEffect(() => {
    if (!!addSiteWidget && !createModalOpen) {
      openCreateModal();
    }
  }, [addSiteWidget, createModalOpen, openCreateModal]);

  const fetchOn = useCallback(() => {
    if (checkMemberCan({ auth, actions: READ_ACTIONS })) return true;

    throw new Error("cannot view site widgets");
  }, [auth]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("siteWidgetIndexPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id]);

  const { data, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    fetchOn,
    baseUrl,
    resource: "site_widget",
    fetcher: getSiteWidgets
  });

  const siteWidgetIds = useMemo(() => {
    return Object.keys(data?.site_widget || {}).reverse();
  }, [data?.site_widget]);

  const groupCounts = useMemo(() => {
    return siteWidgetIds.length ? [siteWidgetIds.length] : [];
  }, [siteWidgetIds.length]);

  const canCreate = useMemo(() => checkMemberCan({ auth, actions: CREATE_ACTIONS }), [auth]);

  useEffect(() => {
    if (createModalOpen) setCreateModalOpen(canCreate);
  }, [canCreate, createModalOpen]);

  const renderSkeleton = () => <SiteWidgetSkeleton />;

  const renderEmptyState = () => <EmptyState type="widget" />;

  const routeToShowPage = useCallback(
    (siteWidgetId) => {
      const showSiteWidgetPath = getPath("showSiteWidgetPath", {
        id: siteWidgetId,
        organization_id: auth.organization.attributes.slug
      }).as;

      router.push(showSiteWidgetPath);
    },
    [auth.organization?.attributes?.slug, router]
  );

  const deleteSiteWidget = useCallback(
    (siteWidgetId) => {
      if (!online) return;

      dispatchOtherReplay(deleteSiteWidget, siteWidgetId);

      destroySiteWidget(siteWidgetId)
        .then(() => {
          onDelete(siteWidgetId);
          updatePrompt({ open: false });
          openToastr(
            generalNotification({
              resource: "site-widgets",
              notificationText: "Widget removed successfully"
            })
          );
        })
        .catch();
    },
    [destroySiteWidget, onDelete, online, openToastr, updatePrompt]
  );

  const deleteSelectedSiteWidget = useCallback(
    (siteWidgetId) => {
      const siteWidget = data.site_widget[siteWidgetId];

      updatePrompt({
        open: true,
        headerText: "Delete widget",
        disableWith: online ? undefined : "Yes",
        callback: () => deleteSiteWidget(siteWidgetId),
        message: `Are you sure you want to delete ${siteWidget.attributes.name} widget?`
      });
    },
    [data.site_widget, deleteSiteWidget, online, updatePrompt]
  );

  const renderCreateModal = () => {
    return (
      <DistroModal open={createModalOpen} closeModal={closeCreateModal}>
        <CreateModal auth={auth} online={online} closeModal={closeCreateModal} />
      </DistroModal>
    );
  };

  const renderHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">#</div>
          <div className="table-cell">Name</div>
          <div className="table-cell">Created</div>
          <div className="table-cell">Status</div>
          <div className="table-cell">Url</div>
          <div className="table-cell">Form Tracking</div>
          <div className="table-cell">SMS Chat</div>
          <div className="table-cell">Call Chat</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  const renderRow = useCallback(
    (index) => (
      <SiteWidgetRow
        auth={auth}
        index={index}
        routeToShowPage={routeToShowPage}
        deleteSelectedSiteWidget={deleteSelectedSiteWidget}
        siteWidget={data.site_widget[siteWidgetIds[index]]}
      />
    ),
    [auth, data.site_widget, deleteSelectedSiteWidget, routeToShowPage, siteWidgetIds]
  );

  return (
    <section className="dashboard-wrapper">
      {renderCreateModal()}
      <Header auth={auth} online={online} canCreate={canCreate} openCreateModal={openCreateModal} />
      <section className="dashboard-body">
        <section className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section has-text">
              <div className="level-item">
                <p className="filter-text">Create &amp; manage widgets</p>
              </div>
            </div>
          </div>
        </section>
        <section className="tab-content-wrapper is-opened">
          <div className="table-wrapper">
            <div className="table is-fullwidth is-hoverable">
              <div className="table-body">
                <GroupedTable
                  loadMore={loadMore}
                  loading={isLoadingMore}
                  skeleton={renderSkeleton}
                  groupCounts={groupCounts}
                  contentIds={siteWidgetIds}
                  groupContent={renderHeader}
                  renderContentRow={renderRow}
                  isReachingEnd={isReachingEnd}
                  noContentRenderer={renderEmptyState}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
    </section>
  );
};

SiteWidgetsIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  getSiteWidgets: PropTypes.func.isRequired,
  destroySiteWidget: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  getSiteWidgets,
  destroySiteWidget
})(withRouter(SiteWidgetsIndex));
