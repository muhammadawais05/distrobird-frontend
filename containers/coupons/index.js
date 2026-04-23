import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useCallback, useState } from "react";

import CouponHeader from "./header";
import getPath from "../../config/url";
import CouponModal from "./couponModal";
import TableDropdown from "./tableDropdown";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import { numberWithCommas } from "../../lib/number";
import { formatTableDate } from "../../lib/dateUtil";
import updatePrompt from "../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../components/swr/withSwrPages";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import getStripeCoupons from "../../actions/stripeCoupons/getStripeCoupons";
import createStripeCoupon from "../../actions/stripeCoupons/createStripeCoupon";
import updateStripeCoupon from "../../actions/stripeCoupons/updateStripeCoupon";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import destroyStripeCoupon from "../../actions/stripeCoupons/destroyStripeCoupon";
import { capitalize, tableRowHeight, dispatchOtherReplay } from "../../lib/object";

const Coupons = ({
  auth,
  online,
  updatePrompt,
  getStripeCoupons,
  createStripeCoupon,
  updateStripeCoupon,
  destroyStripeCoupon
}) => {
  const infiniteLoaderRef = useRef();
  const selectedStripeCouponId = useRef();

  const [showCouponModal, setShowCouponModal] = useState(false);

  const baseUrl = useMemo(() => {
    if (auth.user?.attributes?.role === "admin") {
      return getPath("couponsPath").route;
    }
    return "";
  }, [auth.user?.attributes?.role]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "stripe_coupon",
    fetcher: getStripeCoupons
  });

  const stripeCouponIds = useMemo(() => {
    return Object.keys(data?.stripe_coupon || {}).reverse();
  }, [data?.stripe_coupon]);

  const groupCounts = useMemo(() => {
    return stripeCouponIds.length ? [stripeCouponIds.length] : [];
  }, [stripeCouponIds.length]);

  const updateState = useCallback(
    (obj) => {
      if (obj.toggleCouponModal) {
        setShowCouponModal(!showCouponModal);
      }
    },
    [showCouponModal]
  );

  const setStripeCouponId = useCallback((stripeCouponId) => {
    selectedStripeCouponId.current = stripeCouponId;
  }, []);

  const toggleCouponModal = useCallback(() => {
    setStripeCouponId(null);
    updateState({ toggleCouponModal: true });
  }, [setStripeCouponId, updateState]);

  const deleteCoupon = useCallback(() => {
    return destroyStripeCoupon(selectedStripeCouponId.current).then(() => {
      onDelete(selectedStripeCouponId.current);
      updatePrompt({ open: false });
    });
  }, [destroyStripeCoupon, onDelete, updatePrompt]);

  const triggerDelete = useCallback(() => {
    const coupon = data.stripe_coupon[selectedStripeCouponId.current];
    updatePrompt({
      open: true,
      headerText: "Delete coupon",
      callback: () => deleteCoupon(coupon.id),
      message: `Delete coupon with name - ${coupon.attributes.name}?`
    });
  }, [data?.stripe_coupon, deleteCoupon, updatePrompt]);

  const saveCoupon = useCallback(
    (params) => {
      if (!online) return undefined;

      dispatchOtherReplay(saveCoupon, params);

      const save = params.id ? updateStripeCoupon : createStripeCoupon;

      return save(params).then((response) => {
        onAdd(response);
        infiniteLoaderRef.current.scrollToIndex(0);
        toggleCouponModal();
      });
    },
    [createStripeCoupon, onAdd, online, toggleCouponModal, updateStripeCoupon]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="coupon" />, []);

  const renderTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">NAME</div>
          <div className="table-cell">TYPE</div>
          <div className="table-cell">VALUE</div>
          <div className="table-cell">DURATION</div>
          <div className="table-cell">REDEEM BY</div>
          <div className="table-cell">ACTIONS</div>
        </div>
      </div>
    );
  }, []);

  const renderTableRow = useCallback(
    (index) => {
      const stripeCoupon = data.stripe_coupon[stripeCouponIds[index]];
      const { attributes } = stripeCoupon;
      const { details } = attributes;
      return (
        <div className="table-row" key={stripeCoupon.id}>
          <div className="table-cell">{attributes.name}</div>
          <div className="table-cell">{details.amount_off ? "Amount" : "Percent"}</div>
          <div className="table-cell">
            {details.amount_off ? numberWithCommas(details.amount_off / 100) : `${details.percent_off}%`}
          </div>
          <div className="table-cell">{capitalize(details.duration)}</div>
          <div className="table-cell">
            {details.redeem_by ? formatTableDate(new Date(details.redeem_by * 1000)) : "--"}
          </div>
          <div className="table-cell has-options">
            <TableDropdown
              id={stripeCoupon.id}
              attributes={attributes}
              updateState={updateState}
              triggerDelete={triggerDelete}
              setStripeCouponId={setStripeCouponId}
            />
          </div>
        </div>
      );
    },
    [data?.stripe_coupon, setStripeCouponId, stripeCouponIds, triggerDelete, updateState]
  );

  const renderCouponModal = useCallback(() => {
    const coupon = data?.stripe_coupon?.[selectedStripeCouponId.current];
    const organization = data?.organization?.[coupon?.attributes.organization_id];

    return (
      <DistroModal open={showCouponModal} closeModal={toggleCouponModal} modalClass="balance-topup-modal relay-modal">
        <CouponModal
          online={online}
          coupon={coupon}
          saveCoupon={saveCoupon}
          organization={organization}
          closeModal={toggleCouponModal}
        />
      </DistroModal>
    );
  }, [data?.organization, data?.stripe_coupon, online, saveCoupon, showCouponModal, toggleCouponModal]);

  const renderSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={6} />;
  };

  return (
    <>
      {renderCouponModal()}
      <section className="dashboard-wrapper">
        <CouponHeader auth={auth} online={online} toggleCouponModal={toggleCouponModal} />
        <section className="dashboard-body">
          <section className="reports tab-content-wrapper is-opened">
            <section className="table-options-wrapper">
              <div className="table-options-group level transparent">
                <div className="level-left filters-section has-text people">
                  <div className="level-item">
                    <p className="filter-text">
                      Make customers happy with coupons. Easily create fixed amount coupons or percentage based coupons
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <div className="table-wrapper">
              <div className="table no-checkboxes fixed-width is-fullwidth is-hoverable">
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    skeleton={renderSkeleton}
                    groupCounts={groupCounts}
                    contentIds={stripeCouponIds}
                    loaderRef={infiniteLoaderRef}
                    isReachingEnd={isReachingEnd}
                    fixedItemHeight={tableRowHeight}
                    groupContent={renderTableHeader}
                    renderContentRow={renderTableRow}
                    noContentRenderer={renderEmptyState}
                  />
                </div>
              </div>
            </div>
          </section>
        </section>
      </section>
    </>
  );
};

Coupons.propTypes = {
  online: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getStripeCoupons: PropTypes.func.isRequired,
  createStripeCoupon: PropTypes.func.isRequired,
  updateStripeCoupon: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyStripeCoupon: PropTypes.func.isRequired
};

export default connect(null, {
  updatePrompt,
  getStripeCoupons,
  createStripeCoupon,
  updateStripeCoupon,
  destroyStripeCoupon
})(Coupons);
