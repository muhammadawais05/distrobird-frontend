import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import DistroModal from "../../modal";
import getPath from "../../../config/url";
import usePeopleAttrs from "./usePeopleAttrs";
import SuspenseComponent from "../../suspense";
import ActionsButton from "../../actionsButton";
import useMergeContacts from "./useMergeContacts";
import usePersonSlideout from "./usePersonSlideout";
import useWithSwrPages from "../../swr/withSwrPages";
import LineSkeleton from "../../skeletons/common/line";
import getPeople from "../../../actions/people/getPeople";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import { orgVocab } from "../../../lib/resourceUtil/organization";
import { filterBaseHeight, headerHeight, tabsHeight } from "../../../lib/object";
import PeopleImportModal from "../../../containers/people/import/csv/importModal";
import PersonCreateModal from "../../../containers/people/import/person/createModal";

const usePeopleList = ({ auth, params, online }) => {
  const dispatch = useDispatch();

  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const [filters, setFilters] = useState(params);
  const [currentSlideout, setCurrentSlideout] = useState("");
  const [selectedPersonId, setSelectedPersonId] = useState();
  const [openImportModal, setOpenImportModal] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tabsHeight);

  const openPersonSlideout = currentSlideout === "personSlideout";
  const openMergeContactsSlideout = currentSlideout === "mergeContact";

  const closeSlideout = useCallback(() => setCurrentSlideout(""), []);
  const onOpenImportModal = useCallback(() => setOpenImportModal(true), []);
  const onCloseImportModal = useCallback(() => setOpenImportModal(false), []);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("peoplePath", {
        vocabulary: "people",
        organization_id: auth.organization.id
      }).as;
    }

    return "";
  }, [auth.organization?.id]);

  const fetcher = useCallback(
    (...args) => {
      return dispatch(getPeople(...args));
    },
    [dispatch]
  );

  const { data, onAdd, onDelete, loadMore, clearSwrPages, isReachingEnd, isLoadingMore } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetcher,
    params: filters,
    resource: "person",
    config: DISABLE_ALL_REVALIDATION
  });

  const person = useMemo(() => data?.person?.[selectedPersonId], [data?.person, selectedPersonId]);
  const defaultChannels = useMemo(
    () => person?.attributes?.default_channel_ids?.map((channelId) => data.channel[channelId]),
    [data?.channel, person?.attributes?.default_channel_ids]
  );
  const clearbitData = useMemo(
    () => data?.clearbit_data?.[person?.attributes.clearbit_data_id],
    [data?.clearbit_data, person?.attributes?.clearbit_data_id]
  );

  const onAddForPeople = useCallback(
    (res, scroll = true) => {
      if (res.person && scroll) infiniteLoaderRef.current.scrollToIndex(0);
      onAdd(res);
    },
    [onAdd]
  );

  const afterCreate = useCallback(
    (res) => {
      if (res.person) {
        if (
          res.member?.[auth.member.id] ||
          (params.type !== "for_mine" &&
            Object.keys(auth.member.attributes.team_ids_hash).some((teamId) => !!res.team?.[teamId]))
        ) {
          onAdd(res);
          infiniteLoaderRef.current.scrollToIndex(0);
        }
      }
    },
    [auth.member?.attributes?.team_ids_hash, auth.member?.id, onAdd, params.type]
  );

  const { slideoutData: personSlideoutData } = usePersonSlideout({
    auth,
    online,
    clearbitData,
    closeSlideout,
    resource: person,
    open: openPersonSlideout,
    channels: defaultChannels,
    updateResource: onAddForPeople
  });

  const { attrsToDisplay, resourceFilters, renderAttrSelector, generateCustomAttrsData } = usePeopleAttrs({
    auth,
    data,
    online
  });

  const onPersonSelect = useCallback((selectedId) => {
    setSelectedPersonId(selectedId);
    setCurrentSlideout("personSlideout");
  }, []);

  const openMergeContacts = useCallback(() => {
    setCurrentSlideout("mergeContact");
  }, []);

  const { renderMergeContacts, slideoutData: mergeContactSlideoutData } = useMergeContacts({
    auth,
    onAdd,
    online,
    onDelete,
    closeSlideout,
    open: openMergeContactsSlideout,
    openSlideout: openMergeContacts
  });

  const updateFilters = useCallback(
    (obj) => {
      setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight);
      if (obj.params && obj.validFilters) {
        clearSwrPages(baseUrl, obj.params);
        setFilters({ ...obj.params, ...params });
      }
    },
    [params, baseUrl, clearSwrPages, filterBoxRef, setFilterHeight, setFilters]
  );

  const renderImportModal = () => (
    <DistroModal open={openImportModal} closeModal={onCloseImportModal} modalClass="import-csv-modal relay-modal">
      <PeopleImportModal auth={auth} online={online} onCloseModal={onCloseImportModal} />
    </DistroModal>
  );

  const renderActions = useCallback(
    (disableClickHandler) => {
      return (
        <>
          <a onClick={onOpenImportModal} className="dropdown-item">
            Import {orgVocab(auth).contacts}
          </a>
          <PersonCreateModal
            auth={auth}
            online={online}
            updatePeopleState={afterCreate}
            disableClickHandler={disableClickHandler}
          />
          {/* <NgpImportModal auth={auth} online={online} disableClickHandler={disableClickHandler} /> */}
          {renderMergeContacts()}
        </>
      );
    },
    [auth, afterCreate, onOpenImportModal, online, renderMergeContacts]
  );

  const renderActionsDropdown = useCallback(
    () => (
      <SuspenseComponent
        auth={auth}
        skeleton={() => (
          <div className="level-item">
            <div className="dropdown">
              <LineSkeleton height={33} width={90} />
            </div>
          </div>
        )}
        component={() => <ActionsButton renderAdditionalActions={renderActions} />}
      />
    ),
    [auth, renderActions]
  );

  return {
    data,
    filters,
    loadMore,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    currentSlideout,
    resourceFilters,
    renderImportModal,
    infiniteLoaderRef,
    renderAttrSelector,
    personSlideoutData,
    openPersonSlideout,
    renderActionsDropdown,
    generateCustomAttrsData,
    mergeContactSlideoutData,
    openMergeContactsSlideout
  };
};

usePeopleList.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default usePeopleList;
