import Router from "next/router";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useEffect, useState, useCallback } from "react";

import getPath from "../../../config/url";
import SuspenseComponent from "../../suspense";
import ActionsButton from "../../actionsButton";
import useWithSwrPages from "../../swr/withSwrPages";
import usePeopleAttrs from "../people/usePeopleAttrs";
import LineSkeleton from "../../skeletons/common/line";
import usePersonSlideout from "../people/usePersonSlideout";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { useSegmentsDispatchContext } from "../../contexts/segments";
import { filterBaseHeight, headerHeight } from "../../../lib/object";
import SegmentEditModal from "../../../containers/segments/editModal";
import { checkMemberCan } from "../../../containers/common/can/member";
import { destroySegment, showSegment } from "../../../actions/segments";
import { getVocabPathName } from "../../../lib/resourceUtil/organization";
import { DELETE_SEGMENTS, EDIT_SEGMENTS, READ_SEGMENTS } from "../../../config/ability/constants";

const EDIT_SEGMENT_ACTIONS = [EDIT_SEGMENTS];
const VIEW_SEGMENT_ACTIONS = [READ_SEGMENTS];
const DELETE_SEGMENT_ACTIONS = [DELETE_SEGMENTS];
const DROPDOWN_ACTIONS = [EDIT_SEGMENTS, DELETE_SEGMENTS];

const usePeopleList = ({ id, auth, online, setSegment, resetCheckboxes }) => {
  const dispatch = useDispatch();
  const segmentsDispatch = useSegmentsDispatchContext();

  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const canReadSegments = checkMemberCan({ auth, actions: VIEW_SEGMENT_ACTIONS });
  const canEditSegments = checkMemberCan({ auth, actions: EDIT_SEGMENT_ACTIONS });
  const canDeleteSegments = checkMemberCan({ auth, actions: DELETE_SEGMENT_ACTIONS });
  const canViewActions = checkMemberCan({ auth, actions: DROPDOWN_ACTIONS, mode: "any" });

  const baseUrl = useMemo(() => {
    if (id && canReadSegments && auth.organization?.id) {
      return getPath("showSegmentPath", {
        id,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, id, canReadSegments]);

  const [filters, setFilters] = useState({});
  const [selectedPersonId, setSelectedPersonId] = useState();
  const [openPersonSlideout, setOpenPersonSliseout] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight);

  const closeSlideout = useCallback(() => setOpenPersonSliseout(false), []);

  const reset = useCallback(() => {
    setFilters({});
    resetCheckboxes();
    setOpenPersonSliseout(false);
    setSelectedPersonId(undefined);
    setFilterHeight(headerHeight + filterBaseHeight);
  }, [resetCheckboxes]);

  useEffect(() => {
    reset();
  }, [id, reset]);

  const fetcher = useCallback(
    (...args) => {
      return dispatch(showSegment(...args));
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

  const segment = useMemo(() => Object.values(data?.segment || {})[0], [data]);
  const segmentGroup = useMemo(
    () => data?.group?.[segment?.attributes?.group_id.toString()],
    [data?.group, segment?.attributes?.group_id]
  );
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
    setOpenPersonSliseout(true);
  }, []);

  useEffect(() => {
    setSegment(segment);
  }, [segment, setSegment]);

  const updateFilters = useCallback(
    (obj) => {
      if (obj.params && obj.validFilters) {
        clearSwrPages(baseUrl, obj.params);
        setFilters({ ...obj.params });
        setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight);
      }
    },
    [baseUrl, clearSwrPages, filterBoxRef, setFilterHeight, setFilters]
  );

  const onDestroySegmentConfirm = useCallback(() => {
    if (!online) return undefined;

    return dispatch(destroySegment(id)).then(() => {
      dispatch(updatePrompt({ open: false }));
      segmentsDispatch({ payload: id, type: "REMOVE" });
      Router.push(
        getPath("peoplePath", {
          organization_id: auth.organization.attributes.slug,
          vocabulary: getVocabPathName(auth, "contacts")
        }).as
      );
    });
  }, [auth, id, online, dispatch, segmentsDispatch]);

  const handleDestroySegment = useCallback(() => {
    dispatch(
      updatePrompt({
        open: true,
        headerText: "Delete segment",
        callback: onDestroySegmentConfirm,
        disableWith: online ? undefined : "Yes",
        message: "Are you sure you want to delete the segment?"
      })
    );
  }, [dispatch, onDestroySegmentConfirm, online]);

  const renderActions = useCallback(
    (disableClickHandler) => {
      return (
        <>
          {canEditSegments && (
            <SegmentEditModal
              auth={auth}
              online={online}
              segment={segment}
              updateSegmentState={onAddForPeople}
              disableClickHandler={disableClickHandler}
            />
          )}
          {canDeleteSegments && (
            <a onClick={handleDestroySegment} className="dropdown-item">
              Delete segment
            </a>
          )}
        </>
      );
    },
    [canEditSegments, auth, online, segment, onAddForPeople, canDeleteSegments, handleDestroySegment]
  );

  const renderActionsDropdown = useCallback(
    () => (
      <SuspenseComponent
        hasData
        auth={auth}
        data={segment}
        skeleton={() => (
          <div className="level-item">
            <div className="dropdown">
              <LineSkeleton height={33} width={90} />
            </div>
          </div>
        )}
        component={() => (canViewActions ? <ActionsButton renderAdditionalActions={renderActions} /> : null)}
      />
    ),
    [auth, segment, renderActions, canViewActions]
  );

  return {
    data,
    segment,
    filters,
    loadMore,
    onDelete,
    segmentGroup,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    resourceFilters,
    infiniteLoaderRef,
    personSlideoutData,
    openPersonSlideout,
    renderActionsDropdown,
    generateCustomAttrsData,
    renderAttrSelector: canReadSegments ? renderAttrSelector : null
  };
};

usePeopleList.propTypes = {
  id: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  setGroup: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default usePeopleList;
