import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import WidgetRow from "./row";
import AssignModal from "./assignModal";
import getPath from "../../../../config/url";
import Image from "../../../../components/image";
import { checkMemberCan } from "../../can/member";
import getModel from "../../../../config/modelMap";
import DistroModal from "../../../../components/modal";
import WidgetModal from "../addChannelModal/widgetModal";
import { useWithSWR } from "../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../components/suspense";
import emptyWidgetImage from "../../../../public/images/empty-widget.png";
import Summary from "../../../../components/skeletons/siteWidgets/summary";
import getSiteWidgets from "../../../../actions/siteWidgets/getSiteWidgets";
import { EDIT_SITE_WIDGETS, ASSIGN_OR_UNASSIGN_SITE_WIDGETS } from "../../../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_SITE_WIDGETS];
const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_SITE_WIDGETS];

const Widget = ({ auth, online, isDefault, canCreate, assignable, assignableType, getSiteWidgets }) => {
  const params = useRef({});

  const [openAddWidget, setOpenAddWidget] = useState(false);
  const [openAssignModal, setOpenAssignModal] = useState(false);

  const toggleAddWidgetModal = useCallback(() => {
    return setOpenAddWidget((state) => !state);
  }, []);

  const canAssign = checkMemberCan({
    auth,
    record: assignable,
    actions: ASSIGN_ACTIONS
  });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const toggleOpenAssignModal = useCallback(() => {
    return setOpenAssignModal((state) => !state);
  }, []);

  useEffect(() => {
    if (!canAssign && openAssignModal) toggleOpenAssignModal();
  }, [canAssign, openAssignModal, toggleOpenAssignModal]);

  useEffect(() => {
    if (!canCreate && openAddWidget) toggleAddWidgetModal();
  }, [canCreate, openAddWidget, toggleAddWidgetModal]);

  const baseUrl = useMemo(() => {
    if (assignable?.id && auth.organization?.id) {
      params.current = {
        per_page: "all",
        type: "for_assignable",
        assignable_id: assignable.id,
        assignable_type: getModel(assignableType)
      };

      return getPath("siteWidgetIndexPath", {
        organization_id: auth.organization.id
      }).route;
    }

    return "";
  }, [assignable?.id, assignableType, auth.organization?.id]);

  const { data, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: params.current,
    fetcher: getSiteWidgets
  });

  const siteWidgetsAry = useMemo(() => {
    return data?.site_widget ? Object.values(data.site_widget).reverse() : [];
  }, [data?.site_widget]);

  const isEmpty = data !== undefined && !siteWidgetsAry.length;

  const renderEmptyState = useCallback(() => {
    return (
      <div className="empty-state-container">
        <Image alt="empty state" className="empty-box" src={emptyWidgetImage} />
        <h3 className="empty-state-title">No widgets yet</h3>
        {(canAssign || canCreate) && (
          <>
            <p>
              To create and manage widgets to track site visitors and <br /> form submissions, click the button below.
            </p>
            <br />
          </>
        )}
        {canAssign && (
          <button type="button" onClick={toggleOpenAssignModal} className="button is-dark is-outlined is-rounded">
            <b>Assign site widget</b>
          </button>
        )}
        &nbsp;
        {canCreate && (
          <button type="button" onClick={toggleAddWidgetModal} className="button is-dark is-rounded">
            <b>Add site widget</b>
          </button>
        )}
      </div>
    );
  }, [canAssign, canCreate, toggleOpenAssignModal, toggleAddWidgetModal]);

  const renderSiteWidgets = useCallback(() => {
    return siteWidgetsAry.map((siteWidget) => (
      <WidgetRow
        auth={auth}
        canEdit={canEdit}
        key={siteWidget.id}
        canAssign={canAssign}
        isDefault={isDefault}
        siteWidget={siteWidget}
        mutateDataResource={mutateDataResource}
        assignableName={assignable.attributes.name}
      />
    ));
  }, [auth, canEdit, canAssign, isDefault, siteWidgetsAry, mutateDataResource, assignable?.attributes?.name]);

  const renderSkeleton = useCallback(() => <Summary />, []);

  const afterAssign = useCallback((res) => mutateData(res), [mutateData]);

  const renderModals = () => (
    <>
      <DistroModal
        open={openAssignModal}
        closeModal={toggleOpenAssignModal}
        modalClass="assign-number-modal relay-modal"
      >
        <AssignModal
          auth={auth}
          online={online}
          assignable={assignable}
          afterAssign={afterAssign}
          assignableType={assignableType}
          closeModal={toggleOpenAssignModal}
        />
      </DistroModal>
      <WidgetModal
        auth={auth}
        online={online}
        canCreate={canCreate}
        openModal={openAddWidget}
        assignableId={assignable.id}
        assignableType={assignableType}
        toggleOpenModal={toggleAddWidgetModal}
      />
    </>
  );

  return (
    <>
      {!!assignable && renderModals()}
      <div className="settings-tab-inner">
        <div className="settings-tab-inner-flex">
          <div>
            <h3 className="settings-tab-title">Widget</h3>
            {!isEmpty && <p>Create and manage widgets to track site visitors and form submissions.</p>}
          </div>
        </div>
        {isEmpty ? (
          renderEmptyState()
        ) : (
          <div className="settings-misc-content-container">
            <SuspenseComponent
              hasData
              auth={auth}
              data={data}
              skeleton={renderSkeleton}
              component={renderSiteWidgets}
            />
          </div>
        )}
      </div>
    </>
  );
};

Widget.defaultProps = {
  assignable: undefined
};

Widget.propTypes = {
  online: PropTypes.bool.isRequired,
  isDefault: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  assignable: PropTypes.instanceOf(Object),
  getSiteWidgets: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSiteWidgets })(Widget);
