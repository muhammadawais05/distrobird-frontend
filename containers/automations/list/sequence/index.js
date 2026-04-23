import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import SequenceRow from "./row";
import SequenceModal from "./modals";
import getPath from "../../../../config/url";
import EmptyState from "../../../../components/empty";
import DistroModal from "../../../../components/modal";
import { checkMemberCan } from "../../../common/can/member";
import getSequences from "../../../../actions/sequences/getSequences";
import { READ_SEQUENCES } from "../../../../config/ability/constants";
import useWithSwrPages from "../../../../components/swr/withSwrPages";
import QueryFilter from "../../../../components/queryBuilder/queryFilter";
import ItemsTable from "../../../../components/infiniteLoader/itemsTable";
import RowSkeleton from "../../../../components/skeletons/campaign/sequenceRow";
import { tabsHeight, headerHeight, filterBaseHeight, getFragmentsFromPath } from "../../../../lib/object";

const READ_ACTIONS = [READ_SEQUENCES];
const FILTER_PAGE = { page: "sequences_index" };

const Sequence = ({ auth, online, openModal, setOpenModal, getSequences }) => {
  const router = useRouter();

  const filterBoxRef = useRef();
  const onSequenceAdd = useRef();
  const onClearSwrPages = useRef();
  const onSequenceDelete = useRef();

  const infiniteLoaderRef = useRef();
  const selectedSequenceId = useRef();

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("sequencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const [params, setParams] = useState({});

  const sequenceStatus = useMemo(() => {
    const { tab } = getFragmentsFromPath(router.asPath);
    if (tab === "sequence") {
      return router.query.status;
    }
    return undefined;
  }, [router.asPath, router.query.status]);

  useEffect(() => {
    if (sequenceStatus) {
      setParams({ status: sequenceStatus });
    } else {
      setParams({});
    }
  }, [sequenceStatus]);

  const [filterHeight, setFilterHeight] = useState(headerHeight + tabsHeight + filterBaseHeight);

  const canRead = checkMemberCan({ auth, actions: READ_ACTIONS });

  const setActionCallbacks = useCallback(({ onAdd, onDelete, clearSwrPages }) => {
    onSequenceAdd.current = onAdd;
    onSequenceDelete.current = onDelete;
    onClearSwrPages.current = clearSwrPages;
  }, []);

  const fetchOn = useCallback(() => {
    if (canRead && auth.organization?.id) return true;

    throw new Error("cannot view sequences");
  }, [auth.organization?.id, canRead]);

  const { data, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    fetchOn,
    baseUrl,
    resource: "sequence",
    fetcher: getSequences,
    setCallbacks: setActionCallbacks
  });

  const sequenceIds = useMemo(() => {
    return Object.keys(data?.sequence || {}).reverse();
  }, [data?.sequence]);

  const updateFilters = useCallback(
    (filters) => {
      setFilterHeight(headerHeight + tabsHeight + filterBoxRef.current.offsetHeight);
      if (filters.params && filters.validFilters) {
        const obj = { ...filters.params };
        if (sequenceStatus) obj.status = sequenceStatus;
        onClearSwrPages.current(baseUrl, obj);
        setParams(obj);
      }
    },
    [baseUrl, sequenceStatus]
  );

  const renderSkeleton = useCallback((rows = 5) => <RowSkeleton rows={rows} />, []);

  const onEdit = useCallback(
    (id) => {
      selectedSequenceId.current = id;
      setOpenModal(true);
    },
    [setOpenModal]
  );

  const renderSequenceRow = useCallback(
    (index) => {
      const sequence = data.sequence[sequenceIds[index]];
      const member = data.member[sequence.attributes.member_id];
      return (
        <SequenceRow
          auth={auth}
          member={member}
          online={online}
          onEdit={onEdit}
          sequence={sequence}
          filterStatus={sequenceStatus}
          onSequenceAdd={onSequenceAdd.current}
          onSequenceDelete={onSequenceDelete.current}
        />
      );
    },
    [data?.sequence, data?.member, sequenceIds, auth, online, onEdit, sequenceStatus]
  );

  const renderEmptyState = useCallback(() => {
    const props = { type: "sequence" };
    return <EmptyState {...props} />;
  }, []);

  const afterSave = useCallback(
    (response = null, scroll = false) => {
      if (response) {
        const sequence = Object.values(response.sequence)[0];
        if (selectedSequenceId.current || !sequenceStatus || sequenceStatus === sequence.attributes.status) {
          onSequenceAdd.current(response);
        }
      }
      if (scroll) infiniteLoaderRef.current.scrollToIndex(0);
    },
    [sequenceStatus]
  );

  const onCloseModal = useCallback(() => {
    selectedSequenceId.current = undefined;
    setOpenModal(false);
  }, [setOpenModal]);

  return (
    <>
      <DistroModal open={openModal} closeModal={onCloseModal} modalClass="create-automation-modal relay-modal">
        <SequenceModal
          auth={auth}
          online={online}
          afterSave={afterSave}
          onCloseModal={onCloseModal}
          record={data.sequence?.[selectedSequenceId.current]}
        />
      </DistroModal>
      <section className="table-options-wrapper" ref={filterBoxRef}>
        <div className="table-options-group level">
          <div className="level-left filters-section transactions">
            <div className="level-item">
              <QueryFilter auth={auth} online={online} params={FILTER_PAGE} onChange={updateFilters} />
            </div>
          </div>
          <div className="level-right">
            <div className="level-item" />
          </div>
        </div>
      </section>
      <div className="campaign-block-wrapper no-right-sp" style={{ height: `calc(100vh - 204px)` }}>
        <ItemsTable
          loadMore={loadMore}
          loading={isLoadingMore}
          contentIds={sequenceIds}
          skeleton={renderSkeleton}
          isReachingEnd={isReachingEnd}
          loaderRef={infiniteLoaderRef}
          noContentRenderer={renderEmptyState}
          renderContentRow={renderSequenceRow}
        />
      </div>
    </>
  );
};

Sequence.propTypes = {
  online: PropTypes.bool.isRequired,
  openModal: PropTypes.bool.isRequired,
  setOpenModal: PropTypes.func.isRequired,
  getSequences: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSequences })(Sequence);
