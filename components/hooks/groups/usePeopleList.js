import Router from "next/router";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useEffect, useState, useCallback } from "react";

import getPath from "../../../config/url";
import {
  EDIT_GROUPS,
  READ_GROUPS,
  DELETE_GROUPS,
  ADD_OR_REMOVE_PEOPLE_FROM_GROUP
} from "../../../config/ability/constants";
import SuspenseComponent from "../../suspense";
import ActionsButton from "../../actionsButton";
import usePeopleAttrs from "../people/usePeopleAttrs";
import LineSkeleton from "../../skeletons/common/line";
import useWithSwrPages from "../../swr/withSwrPages";
import usePersonSlideout from "../people/usePersonSlideout";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { useGroupsDispatchContext } from "../../contexts/groups";
import GroupEditModal from "../../../containers/groups/editModal";
import { destroyGroup, showGroup } from "../../../actions/groups";
import { filterBaseHeight, headerHeight } from "../../../lib/object";
import { checkMemberCan } from "../../../containers/common/can/member";
import { getVocabPathName } from "../../../lib/resourceUtil/organization";
import GroupPeopleCreateModal from "../../../containers/groupPeople/addPeopleToGroup";

const EDIT_GROUP_ACTIONS = [EDIT_GROUPS];
const VIEW_GROUP_ACTIONS = [READ_GROUPS];
const DELETE_GROUP_ACTIONS = [DELETE_GROUPS];
const DROPDOWN_ACTIONS = [EDIT_GROUPS, DELETE_GROUPS];
const ADD_PEOPLE_ACTIONS = [ADD_OR_REMOVE_PEOPLE_FROM_GROUP];

const usePeopleList = ({ id, auth, online, setGroup, resetCheckboxes }) => {
  const dispatch = useDispatch();
  const groupsDispatch = useGroupsDispatchContext();

  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const canAddPeople = checkMemberCan({ auth, actions: ADD_PEOPLE_ACTIONS });
  const canReadGroups = checkMemberCan({ auth, actions: VIEW_GROUP_ACTIONS });
  const canEditGroups = checkMemberCan({ auth, actions: EDIT_GROUP_ACTIONS });
  const canDeleteGroups = checkMemberCan({ auth, actions: DELETE_GROUP_ACTIONS });
  const canViewActions = checkMemberCan({ auth, actions: DROPDOWN_ACTIONS, mode: "any" });

  const baseUrl = useMemo(() => {
    if (id && canReadGroups && auth.organization?.id) {
      return getPath("showGroupPath", {
        id,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, canReadGroups, id]);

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
      return dispatch(showGroup(...args));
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

  const group = useMemo(() => Object.values(data?.group || {})[0], [data]);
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
      if (res?.group) groupsDispatch({ payload: res, type: "UPDATE" });
    },
    [groupsDispatch, onAdd]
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
    setGroup(group);
  }, [group, setGroup]);

  const updateFilters = useCallback(
    (obj) => {
      if (obj.params && obj.validFilters) {
        clearSwrPages(baseUrl, obj.params);
        setFilters({ ...obj.params });
      }
      setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight);
    },
    [baseUrl, clearSwrPages, filterBoxRef, setFilterHeight, setFilters]
  );

  const onDestroyGroupConfirm = useCallback(() => {
    if (!online) return undefined;

    return dispatch(destroyGroup(id))
      .then(() => {
        dispatch(updatePrompt({ open: false }));
        groupsDispatch({ payload: id, type: "REMOVE" });
        Router.push(
          getPath("peoplePath", {
            organization_id: auth.organization.attributes.slug,
            vocabulary: getVocabPathName(auth, "contacts")
          }).as
        );
      })
      .catch();
  }, [auth, id, online, dispatch, groupsDispatch]);

  const handleDestroyGroup = useCallback(() => {
    dispatch(
      updatePrompt({
        open: true,
        headerText: "Delete group",
        callback: onDestroyGroupConfirm,
        disableWith: online ? undefined : "Yes",
        message: "Are you sure you want to delete the group?"
      })
    );
  }, [dispatch, onDestroyGroupConfirm, online]);

  const renderActions = useCallback(
    (disableClickHandler) => {
      return (
        <>
          {canAddPeople && (
            <GroupPeopleCreateModal
              auth={auth}
              groupId={id}
              online={online}
              updatePeopleState={onAddForPeople}
              disableClickHandler={disableClickHandler}
            />
          )}
          {canEditGroups && (
            <GroupEditModal
              auth={auth}
              group={group}
              online={online}
              updateGroupState={onAddForPeople}
              disableClickHandler={disableClickHandler}
            />
          )}
          {canDeleteGroups && (
            <a onClick={handleDestroyGroup} className="dropdown-item">
              Delete group
            </a>
          )}
        </>
      );
    },
    [canAddPeople, auth, id, online, onAddForPeople, canEditGroups, group, canDeleteGroups, handleDestroyGroup]
  );

  const renderActionsDropdown = useCallback(
    () => (
      <SuspenseComponent
        hasData
        auth={auth}
        data={group}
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
    [auth, canViewActions, group, renderActions]
  );

  return {
    data,
    group,
    filters,
    loadMore,
    onDelete,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    resourceFilters,
    infiniteLoaderRef,
    openPersonSlideout,
    personSlideoutData,
    renderActionsDropdown,
    generateCustomAttrsData,
    renderAttrSelector: canReadGroups ? renderAttrSelector : null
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
